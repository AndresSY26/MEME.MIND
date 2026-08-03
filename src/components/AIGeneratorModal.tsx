import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Wand2, X, RefreshCw, Check } from 'lucide-react';
import { Translations, Language } from '../i18n';

interface AIGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectImage: (imageUrl: string, name: string) => void;
  t: Translations;
  language: Language;
}

export const AIGeneratorModal: React.FC<AIGeneratorModalProps> = ({
  isOpen,
  onClose,
  onSelectImage,
  t,
  language,
}) => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);

  if (!isOpen) return null;

  const samplePromptsByLang: Record<Language, string[]> = {
    es: [
      'Un gato confundido con un diminuto traje de oficina frente a una laptop',
      'Un perro Shiba Inu dramático con gafas oscuras al atardecer',
      'Un robot retro de los 80 mirando fijamente una rebanada de pizza',
      'Una taza de café de programador cansado con la pantalla encendida en fuego',
    ],
    en: [
      'A confused cat in a tiny business suit sitting in front of a laptop',
      'A dramatic Shiba Inu wearing vintage sunglasses at sunset',
      'A retro 80s robot staring dramatically at a slice of pizza',
      'A tired developer coffee mug with a flaming computer screen in background',
    ],
    ja: [
      'ノートパソコンの前に座る、小さなスーツを着た困惑気味の猫',
      '夕日の中でサングラスをかけたドラマチックな柴犬',
      'ピザの切れ端を劇的に見つめるレトロな80年代ロボット',
      '背景のPC画面が炎上している、疲れ切った開発者のコーヒーカップ',
    ],
  };

  const samplePrompts = samplePromptsByLang[language] || samplePromptsByLang.es;

  const handleGenerate = async (customPrompt?: string) => {
    const finalPrompt = customPrompt || prompt;
    if (!finalPrompt.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/generate-background', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: finalPrompt }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to generate image');
      }

      setGeneratedImage(data.imageUrl);
    } catch (err: any) {
      setError(err.message || 'Image generation failed');
    } finally {
      setLoading(false);
    }
  };

  const handleUseImage = () => {
    if (generatedImage) {
      onSelectImage(generatedImage, `AI Meme - ${prompt.slice(0, 20)}`);
      onClose();
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0C10]/85 backdrop-blur-md"
    >
      <motion.div 
        initial={{ scale: 0.92, opacity: 0, y: 15 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.92, opacity: 0, y: 15 }}
        transition={{ type: 'spring', stiffness: 350, damping: 25 }}
        className="relative w-full max-w-xl bg-[#1F2833] border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-gradient-to-r from-indigo-950/40 via-[#1F2833] to-[#1F2833]">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-indigo-400" />
            <h2 className="text-lg font-bold text-white">{t.aiGenTitle}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300">{t.describeScene}</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={t.scenePlaceholder}
                className="flex-1 bg-[#0B0C10] border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
              <button
                onClick={() => handleGenerate()}
                disabled={loading || !prompt.trim()}
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-sm rounded-xl transition-all flex items-center gap-2 shrink-0 cursor-pointer shadow-md shadow-indigo-900/30"
              >
                {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Wand2 className="w-4 h-4" />}
                <span>{t.generateCaptionsBtn}</span>
              </button>
            </div>
          </div>

          {/* Sample Prompts */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-medium text-slate-400">{t.tryIdeas}</span>
            <div className="flex flex-wrap gap-1.5">
              {samplePrompts.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setPrompt(p);
                    handleGenerate(p);
                  }}
                  className="text-[11px] text-slate-300 bg-[#0B0C10] hover:bg-slate-800 border border-slate-700/80 px-2.5 py-1 rounded-lg transition-colors text-left cursor-pointer"
                >
                  ✨ {p}
                </button>
              ))}
            </div>
          </div>

          {/* Generated Result */}
          {loading && (
            <div className="h-64 rounded-2xl bg-[#0B0C10] border border-slate-800 flex flex-col items-center justify-center text-center p-6 space-y-3">
              <div className="w-12 h-12 rounded-full border-4 border-slate-800 border-t-indigo-500 animate-spin" />
              <p className="text-sm font-semibold text-white">{t.paintingBg}</p>
            </div>
          )}

          {!loading && error && (
            <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-300 text-xs">
              {error}
            </div>
          )}

          {!loading && generatedImage && (
            <div className="space-y-4">
              <div className="aspect-square w-full max-w-xs mx-auto rounded-2xl overflow-hidden border border-slate-800 shadow-xl bg-[#0B0C10]">
                <img src={generatedImage} alt="Generated Background" className="w-full h-full object-cover" />
              </div>

              <button
                onClick={handleUseImage}
                className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-sm rounded-xl shadow-lg hover:opacity-95 transition-opacity flex items-center justify-center gap-2 cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>{t.useAsBg}</span>
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};
