import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MagicCaptionOption } from '../types';
import { Sparkles, Wand2, RefreshCw, X, Check, Laugh, MessageSquareQuote, Info, Edit3, Dices } from 'lucide-react';
import { Translations, Language } from '../i18n';

interface MagicCaptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  isLoading: boolean;
  error: string | null;
  captions: MagicCaptionOption[];
  onApplyCaption: (caption: MagicCaptionOption) => void;
  onRegenerate: (vibe: string, contextHint: string) => void;
  t: Translations;
  language: Language;
}

export const MagicCaptionModal: React.FC<MagicCaptionModalProps> = ({
  isOpen,
  onClose,
  isLoading,
  error,
  captions,
  onApplyCaption,
  onRegenerate,
  t,
  language,
}) => {
  const vibesByLang: Record<Language, { name: string; icon: string }[]> = {
    es: [
      { name: 'Sarcástico y Agudo', icon: '🎭' },
      { name: 'Trabajo y Tecnología', icon: '💼' },
      { name: 'Vida Cotidiana', icon: '🤯' },
      { name: 'Humor Negro y Absurdo', icon: '🖤' },
      { name: 'Tierno y Bonito', icon: '🐱' },
      { name: 'Gen-Z y Viral', icon: '📈' },
    ],
    en: [
      { name: 'Sarcastic & Witty', icon: '🎭' },
      { name: 'Work & Tech Pain', icon: '💼' },
      { name: 'Relatable Life', icon: '🤯' },
      { name: 'Dark & Absurd', icon: '🖤' },
      { name: 'Cute & Wholesome', icon: '🐱' },
      { name: 'Gen-Z & Viral', icon: '📈' },
    ],
    ja: [
      { name: '皮肉＆ウィット', icon: '🎭' },
      { name: '仕事・ITあるある', icon: '💼' },
      { name: '日常あるある', icon: '🤯' },
      { name: 'シュール・ブラック', icon: '🖤' },
      { name: 'ほのぼの・癒やし', icon: '🐱' },
      { name: 'Z世代・トレンド', icon: '📈' },
    ],
  };

  const currentVibes = vibesByLang[language] || vibesByLang.es;
  const [selectedVibe, setSelectedVibe] = useState(currentVibes[0].name);
  const [contextHint, setContextHint] = useState('');
  const [appliedIndex, setAppliedIndex] = useState<number | null>(null);

  // Local editable copy of captions
  const [editableCaptions, setEditableCaptions] = useState<MagicCaptionOption[]>([]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  useEffect(() => {
    setEditableCaptions(captions);
    setEditingIndex(null);
  }, [captions]);

  if (!isOpen) return null;

  const handleApply = (caption: MagicCaptionOption, index: number) => {
    setAppliedIndex(index);
    onApplyCaption(caption);
    setTimeout(() => {
      setAppliedIndex(null);
      onClose();
    }, 400);
  };

  const handleRegenerateSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    onRegenerate(selectedVibe, contextHint);
  };

  const updateCaptionText = (index: number, field: 'topText' | 'bottomText', val: string) => {
    setEditableCaptions((prev) =>
      prev.map((c, i) => (i === index ? { ...c, [field]: val } : c))
    );
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0C10]/85 backdrop-blur-md overflow-y-auto"
    >
      <motion.div 
        initial={{ scale: 0.92, opacity: 0, y: 15 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.92, opacity: 0, y: 15 }}
        transition={{ type: 'spring', stiffness: 350, damping: 25 }}
        className="relative w-full max-w-3xl bg-[#1F2833] border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden my-8"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-gradient-to-r from-[#1F2833] via-indigo-950/40 to-[#1F2833]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 p-0.5 flex items-center justify-center shadow-lg shadow-indigo-900/40">
              <div className="w-full h-full bg-[#0B0C10] rounded-[10px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-indigo-400" />
              </div>
            </div>
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                {t.magicModalTitle}
                <span className="text-[10px] uppercase font-extrabold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  {t.magicModalBadge}
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                {t.magicModalSub}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Vibe Selector & Context Hint Bar */}
          <div className="bg-[#0B0C10]/70 p-4 rounded-2xl border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Laugh className="w-4 h-4 text-indigo-400" />
                {t.selectVibe}
              </label>
            </div>

            <div className="flex flex-wrap gap-2">
              {currentVibes.map((vibe) => (
                <button
                  key={vibe.name}
                  type="button"
                  onClick={() => setSelectedVibe(vibe.name)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                    selectedVibe === vibe.name
                      ? 'bg-indigo-600 text-white font-bold shadow-md shadow-indigo-900/40 scale-105'
                      : 'bg-[#1F2833] text-slate-400 hover:text-white border border-slate-700/80'
                  }`}
                >
                  <span>{vibe.icon}</span>
                  <span>{vibe.name}</span>
                </button>
              ))}
            </div>

            {/* Topic Input */}
            <form onSubmit={handleRegenerateSubmit} className="flex gap-2 pt-1">
              <input
                type="text"
                value={contextHint}
                onChange={(e) => setContextHint(e.target.value)}
                placeholder={t.topicHintPlaceholder}
                className="flex-1 bg-[#1F2833] border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
              <button
                type="submit"
                disabled={isLoading}
                className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-90 disabled:opacity-50 text-white font-bold text-xs rounded-xl transition-all cursor-pointer shadow-md shadow-indigo-900/30"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                <span>{t.generateCaptionsBtn}</span>
              </button>
            </form>
          </div>

          {/* Loading State */}
          {isLoading && (
            <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
              <div className="relative">
                <div className="w-16 h-16 rounded-full border-4 border-slate-800 border-t-indigo-500 border-r-purple-500 animate-spin" />
                <Wand2 className="w-7 h-7 text-indigo-400 absolute inset-0 m-auto animate-pulse" />
              </div>
              <div>
                <h3 className="text-white font-bold text-base">{t.analyzingImage}</h3>
                <p className="text-xs text-slate-400 mt-1">
                  {t.analyzingSub}
                </p>
              </div>
            </div>
          )}

          {/* Error State */}
          {!isLoading && error && (
            <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-2xl text-red-300 text-xs flex items-start gap-3">
              <Info className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">{t.failedCaptions}</p>
                <p className="mt-0.5 opacity-80">{error}</p>
                <button
                  onClick={() => onRegenerate(selectedVibe, contextHint)}
                  className="mt-2 text-indigo-400 underline font-semibold hover:text-indigo-300 cursor-pointer"
                >
                  {t.tryAgain}
                </button>
              </div>
            </div>
          )}

          {/* Captions List */}
          {!isLoading && !error && editableCaptions.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  {t.clickCaptionToOverlay}
                </p>

                {/* Big Re-analyze & Generate New Options Button */}
                <button
                  type="button"
                  onClick={() => onRegenerate(selectedVibe, contextHint)}
                  className="flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/30 px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer"
                >
                  <Dices className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{t.reanalyzeShort}</span>
                </button>
              </div>

              {editableCaptions.map((cap, idx) => {
                const isEditingThis = editingIndex === idx;

                return (
                  <div
                    key={idx}
                    className={`group relative bg-[#0B0C10]/80 hover:bg-[#0B0C10] border border-slate-800 hover:border-indigo-500/60 rounded-2xl p-4 transition-all ${
                      appliedIndex === idx ? 'border-emerald-500 bg-emerald-950/30' : ''
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="space-y-2 flex-1">
                        {/* If in edit mode for this card */}
                        {isEditingThis ? (
                          <div className="space-y-2 p-3 bg-[#1F2833] rounded-xl border border-indigo-500/40">
                            <div>
                              <label className="text-[10px] uppercase font-bold text-slate-400">Setup / Texto Superior</label>
                              <input
                                type="text"
                                value={cap.topText}
                                onChange={(e) => updateCaptionText(idx, 'topText', e.target.value)}
                                className="w-full bg-[#0B0C10] border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                              />
                            </div>
                            <div>
                              <label className="text-[10px] uppercase font-bold text-slate-400">Remate / Texto Inferior</label>
                              <input
                                type="text"
                                value={cap.bottomText}
                                onChange={(e) => updateCaptionText(idx, 'bottomText', e.target.value)}
                                className="w-full bg-[#0B0C10] border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                              />
                            </div>
                            <button
                              type="button"
                              onClick={() => setEditingIndex(null)}
                              className="text-[11px] text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/30 hover:bg-emerald-500/20"
                            >
                              ✓ Listo para aplicar
                            </button>
                          </div>
                        ) : (
                          /* Standard display mode */
                          <div
                            onClick={() => handleApply(cap, idx)}
                            className="cursor-pointer space-y-2"
                          >
                            <div className="flex flex-col gap-1.5">
                              {cap.topText && (
                                <div className="inline-block self-start font-black text-xs sm:text-sm text-white bg-[#1F2833] px-2.5 py-1 rounded-md border border-slate-700 tracking-wide font-sans">
                                  {cap.topText}
                                </div>
                              )}
                              {cap.bottomText && (
                                <div className="inline-block self-start font-black text-xs sm:text-sm text-indigo-300 bg-[#1F2833] px-2.5 py-1 rounded-md border border-slate-700 tracking-wide font-sans">
                                  {cap.bottomText}
                                </div>
                              )}
                            </div>

                            {/* Explanation */}
                            <p className="text-xs text-slate-400 flex items-center gap-1.5 italic">
                              <MessageSquareQuote className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                              <span>"{cap.explanation}"</span>
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Right Action Buttons */}
                      <div className="flex items-center gap-2 shrink-0 self-end sm:self-start">
                        {/* Toggle Inline Edit Button */}
                        <button
                          type="button"
                          onClick={() => setEditingIndex(isEditingThis ? null : idx)}
                          title={t.editCaptionInModal}
                          className="p-2 bg-[#1F2833] hover:bg-slate-800 text-slate-300 hover:text-white rounded-xl border border-slate-700 transition-colors cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5 text-indigo-300" />
                        </button>

                        {/* Apply Button */}
                        <button
                          type="button"
                          onClick={() => handleApply(cap, idx)}
                          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                            appliedIndex === idx
                              ? 'bg-emerald-500 text-slate-950'
                              : 'bg-indigo-600/20 text-indigo-300 group-hover:bg-indigo-600 group-hover:text-white border border-indigo-500/30'
                          }`}
                        >
                          {appliedIndex === idx ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>{t.appliedBtn}</span>
                            </>
                          ) : (
                            <>
                              <Sparkles className="w-3.5 h-3.5" />
                              <span>{t.applyBtn}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Prominent Footer Re-analyze & Generate New Options Button */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onRegenerate(selectedVibe, contextHint)}
                  className="w-full py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-95 text-white font-extrabold text-sm rounded-2xl shadow-lg shadow-indigo-900/30 transition-all flex items-center justify-center gap-2.5 cursor-pointer"
                >
                  <Dices className="w-5 h-5 text-indigo-200 animate-bounce" />
                  <span>{t.reanalyzeBtn}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};
