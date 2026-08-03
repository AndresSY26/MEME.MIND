import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { getLocalizedTemplates } from '../data/templates';
import { Search, Upload, Sparkles, Image as ImageIcon, Flame, Tag } from 'lucide-react';
import { Translations, Language } from '../i18n';

interface TemplatePickerProps {
  onSelectTemplate: (templateUrl: string, name?: string, topText?: string, bottomText?: string) => void;
  onOpenAiGenerator: () => void;
  t: Translations;
  language: Language;
}

export const TemplatePicker: React.FC<TemplatePickerProps> = ({
  onSelectTemplate,
  onOpenAiGenerator,
  t,
  language,
}) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const templates = getLocalizedTemplates(language);

  const categories = [
    { id: 'All', label: t.catAll },
    { id: 'Classic', label: t.catClassic },
    { id: 'Work & Tech', label: t.catWorkTech },
    { id: 'Animals', label: t.catAnimals },
    { id: 'Reaction', label: t.catReaction },
    { id: 'Trending', label: t.catTrending },
  ];

  const filteredTemplates = templates.filter((template) => {
    const matchesCategory = selectedCategory === 'All' || template.category === selectedCategory;
    const matchesSearch =
      template.name.toLowerCase().includes(search.toLowerCase()) ||
      template.tags.some((tag) => tag.toLowerCase().includes(search.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result) {
        onSelectTemplate(result, file.name.replace(/\.[^/.]+$/, ''), t.defaultTopText, t.defaultBottomText);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result) {
        onSelectTemplate(result, file.name.replace(/\.[^/.]+$/, ''), t.defaultTopText, t.defaultBottomText);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Hero Banner & Upload Zone (Elegant Dark Theme) */}
      <div className="relative rounded-3xl bg-[#1F2833] border border-slate-800/80 p-6 sm:p-10 overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 translate-y-12 -translate-x-12 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-bold mb-4">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>{t.heroBadge}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              {t.heroTitleLine1} <br />
              <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-amber-300 bg-clip-text text-transparent">
                {t.heroTitleLine2}
              </span>
            </h1>
            <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              {t.heroDesc}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-lg shadow-indigo-600/30 transition-all hover:scale-105 active:scale-95 cursor-pointer"
              >
                <Upload className="w-4 h-4" />
                <span>{t.uploadCustomBtn}</span>
              </button>

              <button
                onClick={onOpenAiGenerator}
                className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#0B0C10] hover:bg-slate-900 text-slate-200 border border-slate-700 font-semibold text-sm transition-all hover:border-indigo-500/50 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span>{t.generateBgBtn}</span>
              </button>

              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                accept="image/*"
                className="hidden"
              />
            </div>
          </div>

          {/* Drag & Drop Upload Zone */}
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className="group relative border-2 border-dashed border-slate-700 hover:border-indigo-400 bg-[#0B0C10]/80 rounded-2xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all hover:bg-[#0B0C10]"
          >
            <div className="w-14 h-14 rounded-2xl bg-[#1F2833] flex items-center justify-center text-indigo-400 group-hover:scale-110 group-hover:bg-indigo-500/10 transition-all mb-3">
              <Upload className="w-7 h-7" />
            </div>
            <p className="text-white font-semibold text-sm">
              {t.dragDropTitle}
            </p>
            <p className="text-slate-400 text-xs mt-1">
              {t.dragDropSubtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Filters & Search Header */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-indigo-400" />
            <h2 className="text-xl font-bold text-white tracking-tight">
              {t.trendingTemplates}
            </h2>
            <span className="text-xs text-slate-400">({filteredTemplates.length})</span>
          </div>

          {/* Search bar */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full bg-[#1F2833] border border-slate-700/80 rounded-xl pl-10 pr-4 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
            />
          </div>
        </div>

        {/* Categories Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900/40'
                  : 'bg-[#1F2833] text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-700/80'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Templates Grid with Motion */}
      <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {filteredTemplates.map((template, idx) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: Math.min(idx * 0.03, 0.3) }}
            whileHover={{ y: -4, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() =>
              onSelectTemplate(
                template.url,
                template.name,
                template.defaultTopText || t.defaultTopText,
                template.defaultBottomText || t.defaultBottomText
              )
            }
            className="group relative bg-[#1F2833] rounded-2xl border border-slate-800 overflow-hidden cursor-pointer hover:border-indigo-500/60 hover:shadow-xl hover:shadow-indigo-900/40 transition-all flex flex-col"
          >
            <div className="aspect-square bg-[#0B0C10] overflow-hidden relative">
              <img
                src={template.url}
                alt={template.name}
                className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
                loading="lazy"
                crossOrigin="anonymous"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C10]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                <span className="text-xs font-bold text-indigo-300 bg-[#0B0C10]/90 px-2.5 py-1 rounded-md border border-slate-700/80 shadow">
                  {t.useTemplate}
                </span>
              </div>
            </div>

            <div className="p-3 flex-1 flex flex-col justify-between">
              <h3 className="font-semibold text-xs text-slate-200 line-clamp-1 group-hover:text-white">
                {template.name}
              </h3>
              <div className="mt-1 flex items-center justify-between text-[10px] text-slate-400">
                <span className="flex items-center gap-1">
                  <Tag className="w-2.5 h-2.5" />
                  {template.category}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {filteredTemplates.length === 0 && (
        <div className="text-center py-16 bg-[#1F2833]/50 rounded-2xl border border-slate-800">
          <ImageIcon className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-white font-semibold text-base">{t.noTemplatesFound}</h3>
          <p className="text-slate-400 text-xs mt-1">
            {t.noTemplatesDesc}
          </p>
        </div>
      )}
    </div>
  );
};
