import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { TemplatePicker } from './components/TemplatePicker';
import { MemeEditor } from './components/MemeEditor';
import { MagicCaptionModal } from './components/MagicCaptionModal';
import { AIGeneratorModal } from './components/AIGeneratorModal';
import { MemeGallery } from './components/MemeGallery';
import { OutOfCreditsModal } from './components/OutOfCreditsModal';
import { AdBanner } from './components/AdBanner';
import { getLocalizedTemplates, MEME_TEMPLATES_RAW } from './data/templates';
import { MagicCaptionOption, SavedMeme } from './types';
import { Language, translations } from './i18n';
import { getCreditsState, consumeCredit, addBonusCredits, CreditsState } from './utils/credits';

export default function App() {
  const [activeTab, setActiveTab] = useState<'landing' | 'templates' | 'editor' | 'gallery' | 'ai-generator'>('landing');

  // Language state defaulting to Spanish ('es')
  const [language, setLanguage] = useState<Language>('es');
  const t = translations[language];

  // Daily Credits State (100% Private Client-Side)
  const [credits, setCredits] = useState<CreditsState>(() => getCreditsState());
  const [isOutOfCreditsOpen, setIsOutOfCreditsOpen] = useState(false);

  const handleWatchAdBonus = () => {
    const updated = addBonusCredits(2);
    setCredits(updated);
  };

  // Current localized templates
  const localizedTemplates = getLocalizedTemplates(language);

  // Selected Meme Image State
  const [currentImage, setCurrentImage] = useState<string>(localizedTemplates[0].url);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(localizedTemplates[0].id);
  const [templateName, setTemplateName] = useState<string>(localizedTemplates[0].name);
  const [initialTopText, setInitialTopText] = useState<string>(
    localizedTemplates[0].defaultTopText || t.defaultTopText
  );
  const [initialBottomText, setInitialBottomText] = useState<string>(
    localizedTemplates[0].defaultBottomText || t.defaultBottomText
  );

  // When language changes, update template default texts if currently viewing a known template
  useEffect(() => {
    if (selectedTemplateId) {
      const match = localizedTemplates.find((tmpl) => tmpl.id === selectedTemplateId);
      if (match) {
        setTemplateName(match.name);
        setInitialTopText(match.defaultTopText || t.defaultTopText);
        setInitialBottomText(match.defaultBottomText || t.defaultBottomText);
      }
    }
  }, [language]);

  // Magic Caption Modal State
  const [isMagicModalOpen, setIsMagicModalOpen] = useState(false);
  const [isMagicLoading, setIsMagicLoading] = useState(false);
  const [magicError, setMagicError] = useState<string | null>(null);
  const [magicCaptions, setMagicCaptions] = useState<MagicCaptionOption[]>([]);

  // AI Background Generator Modal State
  const [isAiGenModalOpen, setIsAiGenModalOpen] = useState(false);

  // Saved Memes in LocalStorage (100% Private Client-Side)
  const [savedMemes, setSavedMemes] = useState<SavedMeme[]>(() => {
    try {
      const stored = localStorage.getItem('memeai_saved_memes');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('memeai_saved_memes', JSON.stringify(savedMemes));
    } catch (e) {
      console.warn('LocalStorage limit reached or error saving:', e);
      if (savedMemes.length > 1) {
        try {
          const trimmed = savedMemes.slice(0, Math.max(1, savedMemes.length - 2));
          localStorage.setItem('memeai_saved_memes', JSON.stringify(trimmed));
        } catch {
          // Fallback ignore
        }
      }
    }
  }, [savedMemes]);

  // Handle template selection
  const handleSelectTemplate = (
    url: string,
    name?: string,
    topText?: string,
    bottomText?: string
  ) => {
    setCurrentImage(url);
    const matched = localizedTemplates.find((tmpl) => tmpl.url === url);
    setSelectedTemplateId(matched ? matched.id : null);

    if (name) setTemplateName(name);
    setInitialTopText(topText !== undefined ? topText : t.defaultTopText);
    setInitialBottomText(bottomText !== undefined ? bottomText : t.defaultBottomText);
    setActiveTab('editor');
  };

  // Trigger Magic Caption AI Analysis with Credit Enforcement
  const handleTriggerMagicCaption = async (vibe?: string, contextHint = '') => {
    // Check credits
    const currentCredits = getCreditsState();
    if (currentCredits.remaining <= 0) {
      setIsOutOfCreditsOpen(true);
      return;
    }

    setIsMagicModalOpen(true);
    setIsMagicLoading(true);
    setMagicError(null);

    const defaultVibe = language === 'ja' ? '皮肉＆ウィット' : language === 'en' ? 'Sarcastic & Witty' : 'Sarcástico y Agudo';
    const finalVibe = vibe || defaultVibe;

    try {
      let base64Data = currentImage;

      if (!currentImage.startsWith('data:')) {
        const response = await fetch(currentImage, { mode: 'cors' });
        const blob = await response.blob();
        base64Data = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(blob);
        });
      }

      const res = await fetch('/api/magic-caption', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: base64Data,
          vibe: finalVibe,
          contextHint,
          language,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to analyze image context.');
      }

      // Consume 1 AI credit upon successful caption generation
      const consumed = consumeCredit(1);
      setCredits(consumed.state);

      setMagicCaptions(data.captions || []);
    } catch (err: any) {
      console.error('Magic Caption error:', err);
      setMagicError(err.message || 'Could not generate captions. Please check your network connection.');
    } finally {
      setIsMagicLoading(false);
    }
  };

  // Apply selected Magic Caption to editor
  const handleApplyCaption = (caption: MagicCaptionOption) => {
    setInitialTopText(caption.topText);
    setInitialBottomText(caption.bottomText);
  };

  // Save Meme to Gallery
  const handleSaveMemeToGallery = (dataUrl: string, name: string) => {
    const newMeme: SavedMeme = {
      id: `meme-${Date.now()}`,
      name: name || 'Meme Personalizado',
      dataUrl,
      createdAt: new Date().toISOString(),
      templateName,
    };
    setSavedMemes((prev) => [newMeme, ...prev]);
  };

  const handleDeleteSavedMeme = (id: string) => {
    setSavedMemes((prev) => prev.filter((m) => m.id !== id));
  };

  const handleReEditMeme = (saved: SavedMeme) => {
    setCurrentImage(saved.dataUrl);
    setTemplateName(saved.name);
    setInitialTopText('');
    setInitialBottomText('');
    setActiveTab('editor');
  };

  return (
    <div className="min-h-screen bg-[#0B0C10] text-slate-100 flex flex-col font-sans selection:bg-indigo-600 selection:text-white">
      {/* Header Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        savedCount={savedMemes.length}
        onTriggerMagicCaption={() => handleTriggerMagicCaption()}
        language={language}
        onLanguageChange={setLanguage}
        t={t}
        credits={credits}
        onWatchAdBonus={handleWatchAdBonus}
      />

      {/* Main View Area with Animated Tab Transitions */}
      <main className="flex-1 overflow-x-hidden">
        <AnimatePresence mode="wait">
          {activeTab === 'landing' && (
            <motion.div
              key="landing"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <LandingPage
                onStartEditing={() => setActiveTab('editor')}
                onExploreTemplates={() => setActiveTab('templates')}
                onOpenAiGenerator={() => setIsAiGenModalOpen(true)}
                onWatchAdBonus={handleWatchAdBonus}
                credits={credits}
                t={t}
                language={language}
              />
            </motion.div>
          )}

          {activeTab === 'templates' && (
            <motion.div
              key="templates"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <TemplatePicker
                onSelectTemplate={handleSelectTemplate}
                onOpenAiGenerator={() => setIsAiGenModalOpen(true)}
                t={t}
                language={language}
              />
            </motion.div>
          )}

          {activeTab === 'editor' && (
            <motion.div
              key="editor"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <MemeEditor
                currentImage={currentImage}
                templateName={templateName}
                initialTopText={initialTopText}
                initialBottomText={initialBottomText}
                onTriggerMagicCaption={() => handleTriggerMagicCaption()}
                onSaveMemeToGallery={handleSaveMemeToGallery}
                onChangeImageRequested={() => setActiveTab('templates')}
                t={t}
                language={language}
              />
            </motion.div>
          )}

          {activeTab === 'ai-generator' && (
            <motion.div
              key="ai-generator"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
              className="max-w-4xl mx-auto px-4 py-8"
            >
              <AIGeneratorModal
                isOpen={true}
                onClose={() => setActiveTab('editor')}
                onSelectImage={(url, name) => handleSelectTemplate(url, name, t.defaultTopText, t.defaultBottomText)}
                t={t}
                language={language}
              />
            </motion.div>
          )}

          {activeTab === 'gallery' && (
            <motion.div
              key="gallery"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <MemeGallery
                savedMemes={savedMemes}
                onReEditMeme={handleReEditMeme}
                onDeleteMeme={handleDeleteSavedMeme}
                t={t}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Out of Credits Modal */}
      <OutOfCreditsModal
        isOpen={isOutOfCreditsOpen}
        onClose={() => setIsOutOfCreditsOpen(false)}
        onWatchAdBonus={handleWatchAdBonus}
      />

      {/* Magic Caption Modal Overlay */}
      <MagicCaptionModal
        isOpen={isMagicModalOpen}
        onClose={() => setIsMagicModalOpen(false)}
        isLoading={isMagicLoading}
        error={magicError}
        captions={magicCaptions}
        onApplyCaption={handleApplyCaption}
        onRegenerate={(vibe, hint) => handleTriggerMagicCaption(vibe, hint)}
        t={t}
        language={language}
      />

      {/* Standalone AI Background Generator Modal */}
      <AIGeneratorModal
        isOpen={isAiGenModalOpen}
        onClose={() => setIsAiGenModalOpen(false)}
        onSelectImage={(url, name) => handleSelectTemplate(url, name, t.defaultTopText, t.defaultBottomText)}
        t={t}
        language={language}
      />

      {/* Footer with Google AdSense Banner and Privacy note */}
      <footer className="bg-[#1F2833]/80 border-t border-slate-800 py-8 text-center text-xs text-slate-400 mt-12 space-y-6">
        <div className="max-w-5xl mx-auto px-4">
          <AdBanner
            slot="1122334455"
            format="horizontal"
            onWatchAdBonus={handleWatchAdBonus}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-800/80">
          <p>{t.footerTagline}</p>
          <div className="flex items-center gap-4 text-slate-400 font-medium">
            <span>11 Créditos Gratis Diarios</span>
            <span>•</span>
            <span>Español / English / 日本語</span>
            <span>•</span>
            <span className="text-emerald-400 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              🔒 100% Privado en Navegador Local
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
