import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Image as ImageIcon, Wand2, FolderHeart, Globe, Laugh, Zap, Home } from 'lucide-react';
import { Language, Translations } from '../i18n';
import { CreditsState, getTimeUntilResetFormatted } from '../utils/credits';

interface NavbarProps {
  activeTab: 'landing' | 'templates' | 'editor' | 'gallery' | 'ai-generator';
  setActiveTab: (tab: 'landing' | 'templates' | 'editor' | 'gallery' | 'ai-generator') => void;
  savedCount: number;
  onTriggerMagicCaption: () => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  t: Translations;
  credits: CreditsState;
  onWatchAdBonus?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  savedCount,
  onTriggerMagicCaption,
  language,
  onLanguageChange,
  t,
  credits,
  onWatchAdBonus,
}) => {
  const languages: { code: Language; name: string; flag: string }[] = [
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'ja', name: '日本語', flag: '🇯🇵' },
  ];

  interface NavItem {
    id: 'landing' | 'editor' | 'templates' | 'ai-generator' | 'gallery';
    label: string;
    icon: React.ElementType;
    iconColor: string;
    badge?: number;
  }

  const navItems: NavItem[] = [
    { id: 'landing', label: 'Inicio', icon: Home, iconColor: 'text-amber-400' },
    { id: 'editor', label: t.studioTab, icon: Wand2, iconColor: 'text-indigo-400' },
    { id: 'templates', label: t.templatesTab, icon: ImageIcon, iconColor: 'text-purple-400' },
    { id: 'ai-generator', label: t.aiGenTab, icon: Sparkles, iconColor: 'text-pink-400' },
    { id: 'gallery', label: t.myMemesTab, icon: FolderHeart, iconColor: 'text-emerald-400', badge: savedCount },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#1F2833]/90 backdrop-blur-xl border-b border-slate-800/90 text-white shadow-2xl shadow-black/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
        {/* Brand Logo - Animated & Glowing */}
        <motion.div 
          onClick={() => setActiveTab('landing')}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center gap-3 cursor-pointer group shrink-0"
        >
          <div className="relative">
            {/* Ambient Background Glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl blur-md opacity-60 group-hover:opacity-100 transition duration-500 animate-pulse" />
            
            {/* Outer Ring Icon Badge */}
            <motion.div 
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
              className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-500 via-purple-600 to-pink-500 p-[2px] relative z-10 shadow-lg shadow-indigo-500/30"
            >
              <div className="w-full h-full bg-[#0B0C10] rounded-[14px] flex items-center justify-center relative overflow-hidden">
                <motion.div
                  animate={{ y: [0, -2, 0], scale: [1, 1.08, 1] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex items-center justify-center relative z-10"
                >
                  <Laugh className="w-5 h-5 text-indigo-400 group-hover:text-amber-300 transition-colors" />
                </motion.div>
                <Sparkles className="w-3 h-3 text-pink-400 absolute top-1 right-1 opacity-80 animate-ping" />
              </div>
            </motion.div>
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-black text-xl tracking-tight bg-gradient-to-r from-white via-indigo-100 to-purple-300 bg-clip-text text-transparent group-hover:from-indigo-300 group-hover:to-pink-300 transition-all drop-shadow-sm">
                {t.brandName}
              </span>
              <motion.span 
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-[9px] uppercase font-black tracking-widest px-2 py-0.5 rounded-full bg-gradient-to-r from-indigo-500/30 to-purple-500/30 text-indigo-300 border border-indigo-500/40 shadow-sm flex items-center gap-0.5"
              >
                <Zap className="w-2.5 h-2.5 text-amber-300 fill-amber-300" />
                AI
              </motion.span>
            </div>
            <span className="text-[10px] text-slate-400 font-medium tracking-wide hidden sm:block -mt-1">
              Meme Creator & AI Captions
            </span>
          </div>
        </motion.div>

        {/* Navigation Items */}
        <nav className="flex items-center gap-1 bg-[#0B0C10]/60 p-1 rounded-2xl border border-slate-800/80 overflow-x-auto no-scrollbar">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            const Icon = item.icon;

            return (
              <motion.button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`relative flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer shrink-0 z-10 ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="navbarActiveIndicator"
                    className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl shadow-lg shadow-indigo-900/50 border border-indigo-400/30"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}

                <span className="relative z-10 flex items-center gap-1.5">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : item.iconColor}`} />
                  <span className={item.id === 'ai-generator' ? 'hidden md:inline' : ''}>
                    {item.label}
                  </span>
                  {item.id === 'ai-generator' && <span className="md:hidden">IA</span>}

                  {item.badge !== undefined && item.badge > 0 && (
                    <motion.span 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="ml-0.5 px-1.5 py-0.2 text-[10px] font-extrabold rounded-full bg-emerald-400 text-slate-950 shadow-sm"
                    >
                      {item.badge}
                    </motion.span>
                  )}
                </span>
              </motion.button>
            );
          })}
        </nav>

        {/* Right Action Cluster: Daily Credits Badge & Language Switcher & Magic Caption CTA */}
        <div className="flex items-center gap-2">
          {/* Daily Free Credits Badge */}
          <div 
            className="flex items-center gap-1.5 bg-[#0B0C10] border border-amber-500/30 px-2.5 py-1 rounded-xl text-xs font-black text-amber-300 shadow-sm shrink-0"
            title={`Reset de créditos en ${getTimeUntilResetFormatted()}`}
          >
            <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400 animate-pulse" />
            <span className="font-mono text-white text-xs">{credits.remaining}</span>
            <span className="text-[10px] text-slate-400 font-normal">/ {credits.maxDaily}</span>
          </div>

          {/* Language Selector Dropdown */}
          <div className="relative flex items-center bg-[#0B0C10] border border-slate-700/80 rounded-xl px-2 py-1 shadow-inner shrink-0 hidden sm:flex">
            <Globe className="w-3.5 h-3.5 text-indigo-400 mr-1 shrink-0" />
            <select
              value={language}
              onChange={(e) => onLanguageChange(e.target.value as Language)}
              className="bg-transparent text-xs font-bold text-slate-200 focus:outline-none cursor-pointer pr-1"
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code} className="bg-[#1F2833] text-white">
                  {lang.flag} {lang.name}
                </option>
              ))}
            </select>
          </div>

          {/* Magic Caption CTA */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onTriggerMagicCaption}
            className="relative group overflow-hidden flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-600 text-white font-extrabold text-xs sm:text-sm shadow-lg shadow-indigo-900/40 border border-indigo-400/30 cursor-pointer shrink-0"
          >
            <span className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out" />
            <Sparkles className="w-4 h-4 text-amber-300 animate-spin" style={{ animationDuration: '4s' }} />
            <span className="hidden lg:inline relative z-10">{t.magicCaptionBtn}</span>
            <span className="lg:hidden relative z-10">IA ✨</span>
          </motion.button>
        </div>
      </div>
    </header>
  );
};

