import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { TextOverlay, StickerItem, CanvasFilter, AspectRatioOption } from '../types';
import { renderMemeCanvas, downloadCanvasImage, copyCanvasToClipboard } from '../utils/canvas';
import { StickerPicker } from './StickerPicker';
import {
  Sparkles,
  Download,
  Copy,
  Save,
  Plus,
  Trash2,
  Type,
  Maximize2,
  Sliders,
  Check,
  Layers,
  Palette,
  Smile,
  RefreshCw,
  RotateCw,
  RotateCcw,
  FlipHorizontal,
  Move,
  ZoomIn,
} from 'lucide-react';
import { Translations, Language } from '../i18n';

interface MemeEditorProps {
  currentImage: string;
  templateName?: string;
  initialTopText?: string;
  initialBottomText?: string;
  onTriggerMagicCaption: () => void;
  onSaveMemeToGallery: (dataUrl: string, name: string) => void;
  onChangeImageRequested: () => void;
  t: Translations;
  language: Language;
}

export const MemeEditor: React.FC<MemeEditorProps> = ({
  currentImage,
  templateName = 'Custom Meme',
  initialTopText,
  initialBottomText,
  onTriggerMagicCaption,
  onSaveMemeToGallery,
  onChangeImageRequested,
  t,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageObjRef = useRef<HTMLImageElement | null>(null);

  const topText = initialTopText || t.defaultTopText;
  const bottomText = initialBottomText || t.defaultBottomText;

  // Editor States
  const [textOverlays, setTextOverlays] = useState<TextOverlay[]>([
    {
      id: 'top-1',
      text: topText,
      x: 50,
      y: 12,
      fontSize: 44,
      fontFamily: 'Impact',
      fillStyle: '#ffffff',
      strokeStyle: '#000000',
      strokeWidth: 6,
      alignment: 'center',
      isUppercase: true,
      isBold: true,
      opacity: 1,
      rotation: 0,
    },
    {
      id: 'bottom-1',
      text: bottomText,
      x: 50,
      y: 88,
      fontSize: 44,
      fontFamily: 'Impact',
      fillStyle: '#ffffff',
      strokeStyle: '#000000',
      strokeWidth: 6,
      alignment: 'center',
      isUppercase: true,
      isBold: true,
      opacity: 1,
      rotation: 0,
    },
  ]);

  const [activeOverlayId, setActiveOverlayId] = useState<string | null>('top-1');
  const [activeStickerId, setActiveStickerId] = useState<string | null>(null);
  const [stickers, setStickers] = useState<StickerItem[]>([]);
  const [filter, setFilter] = useState<CanvasFilter>('none');
  const [aspectRatio, setAspectRatio] = useState<AspectRatioOption>('original');
  const [activeTab, setActiveTab] = useState<'text' | 'stickers' | 'filters'>('text');
  const [copiedToast, setCopiedToast] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  // Dragging state on Canvas
  const [isDragging, setIsDragging] = useState(false);
  const [dragTarget, setDragTarget] = useState<'text' | 'sticker' | null>(null);

  // Update initial text when template changes
  useEffect(() => {
    setTextOverlays([
      {
        id: 'top-1',
        text: initialTopText || t.defaultTopText,
        x: 50,
        y: 12,
        fontSize: 44,
        fontFamily: 'Impact',
        fillStyle: '#ffffff',
        strokeStyle: '#000000',
        strokeWidth: 6,
        alignment: 'center',
        isUppercase: true,
        isBold: true,
        opacity: 1,
        rotation: 0,
      },
      {
        id: 'bottom-1',
        text: initialBottomText || t.defaultBottomText,
        x: 50,
        y: 88,
        fontSize: 44,
        fontFamily: 'Impact',
        fillStyle: '#ffffff',
        strokeStyle: '#000000',
        strokeWidth: 6,
        alignment: 'center',
        isUppercase: true,
        isBold: true,
        opacity: 1,
        rotation: 0,
      },
    ]);
  }, [currentImage, initialTopText, initialBottomText, t.defaultTopText, t.defaultBottomText]);

  // Load image object
  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      imageObjRef.current = img;
      setIsImageLoaded(true);
      triggerRender();
    };
    img.src = currentImage;
  }, [currentImage]);

  // Re-render canvas whenever controls change
  const triggerRender = () => {
    if (canvasRef.current && imageObjRef.current) {
      renderMemeCanvas({
        canvas: canvasRef.current,
        image: imageObjRef.current,
        textOverlays,
        stickers,
        filter,
        aspectRatio,
        activeOverlayId,
        activeStickerId,
      });
    }
  };

  useEffect(() => {
    if (isImageLoaded) {
      triggerRender();
    }
  }, [textOverlays, stickers, filter, aspectRatio, activeOverlayId, activeStickerId, isImageLoaded]);

  // Active overlay object
  const activeOverlay = textOverlays.find((o) => o.id === activeOverlayId) || textOverlays[0];

  // Active sticker object
  const activeSticker = stickers.find((s) => s.id === activeStickerId) || stickers[stickers.length - 1] || null;

  // Text modification handlers
  const updateActiveText = (updates: Partial<TextOverlay>) => {
    if (!activeOverlay) return;
    setTextOverlays((prev) =>
      prev.map((item) => (item.id === activeOverlay.id ? { ...item, ...updates } : item))
    );
  };

  // Sticker modification handlers
  const updateActiveSticker = (updates: Partial<StickerItem>) => {
    if (!activeSticker) return;
    setStickers((prev) =>
      prev.map((item) => (item.id === activeSticker.id ? { ...item, ...updates } : item))
    );
  };

  const handleAddCustomText = () => {
    const newId = `text-${Date.now()}`;
    const newOverlay: TextOverlay = {
      id: newId,
      text: 'NUEVO TEXTO',
      x: 50,
      y: 50,
      fontSize: 40,
      fontFamily: 'Impact',
      fillStyle: '#818cf8', // Indigo
      strokeStyle: '#000000',
      strokeWidth: 5,
      alignment: 'center',
      isUppercase: true,
      isBold: true,
      opacity: 1,
      rotation: 0,
    };
    setTextOverlays((prev) => [...prev, newOverlay]);
    setActiveOverlayId(newId);
  };

  const handleDeleteTextLayer = (id: string) => {
    if (textOverlays.length <= 1) return;
    const nextList = textOverlays.filter((o) => o.id !== id);
    setTextOverlays(nextList);
    setActiveOverlayId(nextList[0]?.id || null);
  };

  // Sticker Handler
  const handleAddEmojiSticker = (emoji: string) => {
    const newId = `sticker-${Date.now()}`;
    const newSticker: StickerItem = {
      id: newId,
      type: 'emoji',
      content: emoji,
      x: Math.round(50 + (Math.random() * 20 - 10)),
      y: Math.round(50 + (Math.random() * 20 - 10)),
      size: 80,
      rotation: 0,
      flipX: false,
    };
    setStickers((prev) => [...prev, newSticker]);
    setActiveStickerId(newId);
    setActiveTab('stickers');
  };

  // Canvas Mouse / Touch Dragging Handler
  const handleStartDrag = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const clickXPercent = ((clientX - rect.left) / rect.width) * 100;
    const clickYPercent = ((clientY - rect.top) / rect.height) * 100;

    let closestStickerId: string | null = null;
    let minStickerDist = 999;
    stickers.forEach((st) => {
      const dist = Math.hypot(st.x - clickXPercent, st.y - clickYPercent);
      if (dist < minStickerDist && dist < 22) {
        minStickerDist = dist;
        closestStickerId = st.id;
      }
    });

    let closestTextId: string | null = null;
    let minTextDist = 999;
    textOverlays.forEach((o) => {
      const dist = Math.hypot(o.x - clickXPercent, o.y - clickYPercent);
      if (dist < minTextDist && dist < 25) {
        minTextDist = dist;
        closestTextId = o.id;
      }
    });

    if (closestStickerId && minStickerDist <= minTextDist) {
      setActiveStickerId(closestStickerId);
      setDragTarget('sticker');
      setIsDragging(true);
    } else if (closestTextId) {
      setActiveOverlayId(closestTextId);
      setDragTarget('text');
      setIsDragging(true);
    }
  };

  const handleMoveDrag = (clientX: number, clientY: number) => {
    if (!isDragging || !canvasRef.current || !dragTarget) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const xPercent = Math.max(5, Math.min(95, ((clientX - rect.left) / rect.width) * 100));
    const yPercent = Math.max(5, Math.min(95, ((clientY - rect.top) / rect.height) * 100));

    if (dragTarget === 'text') {
      updateActiveText({ x: Math.round(xPercent), y: Math.round(yPercent) });
    } else if (dragTarget === 'sticker' && activeSticker) {
      updateActiveSticker({ x: Math.round(xPercent), y: Math.round(yPercent) });
    }
  };

  const handleCanvasMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    handleStartDrag(e.clientX, e.clientY);
  };

  const handleCanvasMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    handleMoveDrag(e.clientX, e.clientY);
  };

  const handleCanvasMouseUp = () => {
    setIsDragging(false);
    setDragTarget(null);
  };

  const handleCanvasTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (e.touches.length > 0) {
      handleStartDrag(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleCanvasTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (e.touches.length > 0) {
      handleMoveDrag(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  // Export handlers
  const handleDownload = () => {
    if (canvasRef.current) {
      downloadCanvasImage(canvasRef.current, `meme-${Date.now()}.png`);
    }
  };

  const handleCopyClipboard = async () => {
    if (canvasRef.current) {
      const success = await copyCanvasToClipboard(canvasRef.current);
      if (success) {
        setCopiedToast(true);
        setTimeout(() => setCopiedToast(false), 2000);
      }
    }
  };

  const handleSaveToGallery = () => {
    if (canvasRef.current) {
      const dataUrl = canvasRef.current.toDataURL('image/png');
      onSaveMemeToGallery(dataUrl, templateName);
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 2000);
    }
  };

  const fontOptions = ['Impact', 'Inter', 'Comic Sans MS', 'Bebas Neue', 'Permanent Marker'];
  const colorSwatches = ['#ffffff', '#818cf8', '#fbbf24', '#ef4444', '#22c55e', '#000000', '#ec4899'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Studio Bar Header */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between bg-[#1F2833] p-4 rounded-2xl border border-slate-800 shadow-xl">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            {t.studioTitle}
            <span className="text-xs font-normal text-slate-400">({templateName})</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            {t.studioDesc}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <button
            onClick={onTriggerMagicCaption}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-indigo-500 via-purple-600 to-indigo-600 text-white font-bold text-xs rounded-xl shadow-lg shadow-indigo-900/40 hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4 animate-spin text-amber-300" style={{ animationDuration: '4s' }} />
            <span>{t.magicCaptionBtn}</span>
          </button>

          <button
            onClick={onChangeImageRequested}
            className="px-3.5 py-2.5 bg-[#0B0C10] hover:bg-slate-900 text-slate-300 text-xs font-semibold rounded-xl border border-slate-700 transition-colors cursor-pointer"
          >
            {t.changeTemplate}
          </button>
        </div>
      </div>

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Canvas Preview */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative bg-[#0B0C10] rounded-3xl border border-slate-800 p-4 sm:p-6 shadow-2xl flex flex-col items-center justify-center overflow-hidden">
            <canvas
              ref={canvasRef}
              onMouseDown={handleCanvasMouseDown}
              onMouseMove={handleCanvasMouseMove}
              onMouseUp={handleCanvasMouseUp}
              onMouseLeave={handleCanvasMouseUp}
              onTouchStart={handleCanvasTouchStart}
              onTouchMove={handleCanvasTouchMove}
              onTouchEnd={handleCanvasMouseUp}
              className="max-w-full max-h-[600px] rounded-xl shadow-xl border border-slate-800 cursor-grab active:cursor-grabbing touch-none"
            />

            {!isImageLoaded && (
              <div className="py-20 flex flex-col items-center justify-center text-slate-400 text-sm gap-2">
                <RefreshCw className="w-6 h-6 animate-spin text-indigo-400" />
                <span>{t.loadingCanvas}</span>
              </div>
            )}

            <div className="mt-3 text-[11px] text-slate-400 flex items-center gap-1.5">
              <span>{t.dragTip}</span>
            </div>
          </div>

          {/* Quick Action Bar Under Canvas */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <button
              onClick={handleDownload}
              className="py-3 px-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-2xl shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>{t.downloadBtn}</span>
            </button>

            <button
              onClick={handleCopyClipboard}
              className="py-3 px-4 bg-[#1F2833] hover:bg-slate-800 text-white font-bold text-xs rounded-2xl border border-slate-700 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              {copiedToast ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-indigo-300" />}
              <span>{copiedToast ? t.copiedBtn : t.copyImageBtn}</span>
            </button>

            <button
              onClick={handleSaveToGallery}
              className="py-3 px-4 bg-[#1F2833] hover:bg-slate-800 text-white font-bold text-xs rounded-2xl border border-slate-700 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              {savedToast ? <Check className="w-4 h-4 text-emerald-400" /> : <Save className="w-4 h-4 text-emerald-400" />}
              <span>{savedToast ? t.savedBtn : t.saveGalleryBtn}</span>
            </button>

            <button
              onClick={onTriggerMagicCaption}
              className="py-3 px-4 bg-indigo-950/60 hover:bg-indigo-900/80 text-indigo-200 font-bold text-xs rounded-2xl border border-indigo-800/60 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>{t.magicCaptionBtn}</span>
            </button>
          </div>
        </div>

        {/* Right Column: Editing Controls */}
        <div className="lg:col-span-5 bg-[#1F2833] rounded-3xl border border-slate-800 p-5 sm:p-6 space-y-6 shadow-2xl">
          {/* Controls Tabs */}
          <div className="flex items-center gap-1 bg-[#0B0C10] p-1.5 rounded-2xl border border-slate-800">
            <button
              onClick={() => setActiveTab('text')}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === 'text'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Type className="w-3.5 h-3.5" />
              <span>{t.textLayersTab}</span>
            </button>

            <button
              onClick={() => setActiveTab('stickers')}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === 'stickers'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Smile className="w-3.5 h-3.5" />
              <span>{t.stickersTab}</span>
            </button>

            <button
              onClick={() => setActiveTab('filters')}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === 'filters'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>{t.filtersTab}</span>
            </button>
          </div>

          {/* TAB 1: TEXT LAYERS & STYLING */}
          {activeTab === 'text' && (
            <div className="space-y-5">
              {/* Layer Selection Chips */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-indigo-400" />
                    {t.selectTextLayer}
                  </label>
                  <button
                    onClick={handleAddCustomText}
                    className="text-[11px] font-bold text-indigo-300 hover:text-white flex items-center gap-1 bg-indigo-500/10 px-2.5 py-1 rounded-lg border border-indigo-500/30 cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                    <span>{t.addTextBox}</span>
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {textOverlays.map((overlay, index) => (
                    <div
                      key={overlay.id}
                      onClick={() => setActiveOverlayId(overlay.id)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer border transition-all ${
                        activeOverlayId === overlay.id
                          ? 'bg-indigo-600 text-white border-indigo-500 shadow-md'
                          : 'bg-[#0B0C10] text-slate-400 border-slate-800 hover:text-white'
                      }`}
                    >
                      <span className="truncate max-w-[110px]">
                        {overlay.text || `Capa ${index + 1}`}
                      </span>
                      {textOverlays.length > 1 && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteTextLayer(overlay.id);
                          }}
                          className="hover:text-red-300 p-0.5 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Text Input Box */}
              {activeOverlay && (
                <div className="space-y-4 bg-[#0B0C10] p-4 rounded-2xl border border-slate-800">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-800/80 pb-2">
                    <span className="text-[11px] font-semibold text-indigo-300 flex items-center gap-1.5">
                      {t.editManualTip}
                    </span>
                    <button
                      type="button"
                      onClick={onTriggerMagicCaption}
                      className="text-[11px] font-bold text-amber-300 hover:text-amber-200 bg-amber-500/10 hover:bg-amber-500/20 px-2.5 py-1 rounded-lg border border-amber-500/30 flex items-center gap-1 cursor-pointer transition-colors shrink-0"
                    >
                      <Sparkles className="w-3 h-3 text-amber-400" />
                      <span>{t.reanalyzeShort}</span>
                    </button>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-400">{t.captionTextLabel}</label>
                    <textarea
                      rows={2}
                      value={activeOverlay.text}
                      onChange={(e) => updateActiveText({ text: e.target.value })}
                      placeholder={t.captionTextPlaceholder}
                      className="w-full bg-[#1F2833] border border-indigo-500/30 focus:border-indigo-500 rounded-xl p-3 text-sm font-semibold text-white focus:outline-none resize-none shadow-inner"
                    />
                  </div>

                  {/* Font Family & Uppercase Toggle */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[11px] font-medium text-slate-400">{t.fontStyleLabel}</label>
                      <select
                        value={activeOverlay.fontFamily}
                        onChange={(e) => updateActiveText({ fontFamily: e.target.value })}
                        className="w-full mt-1 bg-[#1F2833] border border-slate-700 rounded-xl p-2 text-xs text-white focus:outline-none cursor-pointer"
                      >
                        {fontOptions.map((f) => (
                          <option key={f} value={f}>
                            {f}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-[11px] font-medium text-slate-400">{t.textTransformLabel}</label>
                      <button
                        onClick={() => updateActiveText({ isUppercase: !activeOverlay.isUppercase })}
                        className={`w-full mt-1 py-2 px-3 rounded-xl text-xs font-bold border transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                          activeOverlay.isUppercase
                            ? 'bg-indigo-600 text-white border-indigo-500'
                            : 'bg-[#1F2833] text-slate-400 border-slate-800'
                        }`}
                      >
                        <Type className="w-3.5 h-3.5" />
                        <span>{activeOverlay.isUppercase ? t.uppercase : t.normalCase}</span>
                      </button>
                    </div>
                  </div>

                  {/* Font Size & Stroke Width Sliders */}
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-[11px] text-slate-400 font-medium">
                        <span>{t.fontSize}</span>
                        <span>{activeOverlay.fontSize}px</span>
                      </div>
                      <input
                        type="range"
                        min="20"
                        max="90"
                        value={activeOverlay.fontSize}
                        onChange={(e) => updateActiveText({ fontSize: Number(e.target.value) })}
                        className="w-full accent-indigo-500 cursor-pointer"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] text-slate-400 font-medium">
                        <span>{t.outlineStroke}</span>
                        <span>{activeOverlay.strokeWidth}px</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="12"
                        value={activeOverlay.strokeWidth}
                        onChange={(e) => updateActiveText({ strokeWidth: Number(e.target.value) })}
                        className="w-full accent-indigo-500 cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* Text Color Swatches */}
                  <div className="space-y-2">
                    <label className="text-[11px] font-medium text-slate-400 flex items-center gap-1">
                      <Palette className="w-3.5 h-3.5 text-indigo-400" />
                      {t.textFillColor}
                    </label>
                    <div className="flex items-center gap-2">
                      {colorSwatches.map((color) => (
                        <button
                          key={color}
                          onClick={() => updateActiveText({ fillStyle: color })}
                          style={{ backgroundColor: color }}
                          className={`w-7 h-7 rounded-full border-2 transition-transform hover:scale-110 cursor-pointer ${
                            activeOverlay.fillStyle === color ? 'border-indigo-400 scale-110 ring-2 ring-indigo-400/30' : 'border-slate-700'
                          }`}
                        />
                      ))}
                      <input
                        type="color"
                        value={activeOverlay.fillStyle}
                        onChange={(e) => updateActiveText({ fillStyle: e.target.value })}
                        className="w-7 h-7 rounded-full cursor-pointer bg-transparent border-0"
                        title="Color Personalizado"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: STICKERS & EMOJIS */}
          {activeTab === 'stickers' && (
            <div className="space-y-4">
              <StickerPicker onAddEmoji={handleAddEmojiSticker} />

              {stickers.length > 0 && (
                <div className="bg-[#0B0C10] p-4 rounded-2xl border border-slate-800 space-y-4">
                  {/* List of active stickers */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
                      <span className="flex items-center gap-1.5">
                        <Smile className="w-3.5 h-3.5 text-indigo-400" />
                        {t.activeStickers} ({stickers.length})
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setStickers([]);
                          setActiveStickerId(null);
                        }}
                        className="text-[11px] text-red-400 hover:text-red-300 font-bold hover:underline cursor-pointer"
                      >
                        {t.clearAll}
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {stickers.map((st) => {
                        const isSelected = activeSticker?.id === st.id;
                        return (
                          <div
                            key={st.id}
                            onClick={() => setActiveStickerId(st.id)}
                            className={`group text-lg bg-[#1F2833] border px-3 py-1.5 rounded-xl flex items-center gap-2 cursor-pointer transition-all ${
                              isSelected
                                ? 'border-indigo-500 bg-indigo-950/40 ring-2 ring-indigo-500/30 scale-105'
                                : 'border-slate-700 hover:border-slate-500'
                            }`}
                          >
                            <span>{st.content}</span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setStickers((prev) => prev.filter((item) => item.id !== st.id));
                                if (activeStickerId === st.id) {
                                  setActiveStickerId(null);
                                }
                              }}
                              className="text-xs text-slate-400 hover:text-red-400 ml-1 transition-colors cursor-pointer"
                              title="Eliminar"
                            >
                              ×
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Active Sticker Editor Controls */}
                  {activeSticker && (
                    <div className="pt-3 border-t border-slate-800 space-y-4">
                      {/* Control Header */}
                      <div className="flex items-center justify-between bg-[#1F2833] p-3 rounded-xl border border-indigo-500/30">
                        <div className="flex items-center gap-2.5">
                          <span className="text-3xl bg-[#0B0C10] p-1.5 rounded-lg border border-slate-700">
                            {activeSticker.content}
                          </span>
                          <div>
                            <span className="text-xs font-bold text-white block">
                              {t.selectStickerToEdit}
                            </span>
                            <span className="text-[10px] text-slate-400">
                              X: {activeSticker.x}% | Y: {activeSticker.y}% | {activeSticker.size}px | {activeSticker.rotation}°
                            </span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            setStickers((prev) => prev.filter((item) => item.id !== activeSticker.id));
                            setActiveStickerId(null);
                          }}
                          className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg border border-red-500/30 transition-colors cursor-pointer"
                          title="Eliminar emoji"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* SIZE CONTROL */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
                          <span className="flex items-center gap-1.5">
                            <ZoomIn className="w-3.5 h-3.5 text-indigo-400" />
                            {t.stickerSize}
                          </span>
                          <span className="text-indigo-400 font-bold">{activeSticker.size}px</span>
                        </div>

                        <input
                          type="range"
                          min="20"
                          max="250"
                          step="2"
                          value={activeSticker.size}
                          onChange={(e) => updateActiveSticker({ size: Number(e.target.value) })}
                          className="w-full accent-indigo-500 bg-slate-800 rounded-lg h-2 cursor-pointer"
                        />

                        {/* Quick Size Presets */}
                        <div className="flex items-center gap-1.5">
                          {[
                            { label: '40px', val: 40 },
                            { label: '80px', val: 80 },
                            { label: '120px', val: 120 },
                            { label: '180px', val: 180 },
                          ].map((p) => (
                            <button
                              key={p.val}
                              type="button"
                              onClick={() => updateActiveSticker({ size: p.val })}
                              className={`flex-1 py-1 text-[10px] font-bold rounded-lg border transition-all cursor-pointer ${
                                activeSticker.size === p.val
                                  ? 'bg-indigo-600 text-white border-indigo-500'
                                  : 'bg-[#1F2833] text-slate-400 border-slate-700 hover:text-white'
                              }`}
                            >
                              {p.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* ROTATION & FLIP CONTROL */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
                          <span className="flex items-center gap-1.5">
                            <RotateCw className="w-3.5 h-3.5 text-indigo-400" />
                            {t.stickerRotation}
                          </span>
                          <span className="text-indigo-400 font-bold">{activeSticker.rotation}°</span>
                        </div>

                        <input
                          type="range"
                          min="-180"
                          max="180"
                          step="5"
                          value={activeSticker.rotation}
                          onChange={(e) => updateActiveSticker({ rotation: Number(e.target.value) })}
                          className="w-full accent-indigo-500 bg-slate-800 rounded-lg h-2 cursor-pointer"
                        />

                        {/* Quick Rotate & Flip buttons */}
                        <div className="flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => updateActiveSticker({ rotation: (activeSticker.rotation - 90 + 360) % 360 })}
                            className="flex-1 py-1.5 bg-[#1F2833] hover:bg-slate-800 text-slate-300 text-xs font-semibold rounded-lg border border-slate-700 flex items-center justify-center gap-1 cursor-pointer"
                            title="Girar 90° a la izquierda"
                          >
                            <RotateCcw className="w-3 h-3 text-indigo-400" />
                            <span>-90°</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => updateActiveSticker({ rotation: (activeSticker.rotation + 90) % 360 })}
                            className="flex-1 py-1.5 bg-[#1F2833] hover:bg-slate-800 text-slate-300 text-xs font-semibold rounded-lg border border-slate-700 flex items-center justify-center gap-1 cursor-pointer"
                            title="Girar 90° a la derecha"
                          >
                            <RotateCw className="w-3 h-3 text-indigo-400" />
                            <span>+90°</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => updateActiveSticker({ rotation: 0 })}
                            className="py-1.5 px-2 bg-[#1F2833] hover:bg-slate-800 text-slate-400 hover:text-white text-xs font-semibold rounded-lg border border-slate-700 cursor-pointer"
                            title="Restablecer ángulo"
                          >
                            0°
                          </button>

                          {/* Horizontal Flip Toggle */}
                          <button
                            type="button"
                            onClick={() => updateActiveSticker({ flipX: !activeSticker.flipX })}
                            className={`flex-1 py-1.5 px-2 text-xs font-bold rounded-lg border transition-all flex items-center justify-center gap-1 cursor-pointer ${
                              activeSticker.flipX
                                ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-900/30'
                                : 'bg-[#1F2833] text-slate-300 border-slate-700 hover:text-white'
                            }`}
                            title={t.stickerFlipHorizontal}
                          >
                            <FlipHorizontal className="w-3.5 h-3.5" />
                            <span>{t.stickerFlipHorizontal}</span>
                          </button>
                        </div>
                      </div>

                      {/* POSITION MANUAL CONTROLS */}
                      <div className="space-y-2 pt-1">
                        <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
                          <span className="flex items-center gap-1.5">
                            <Move className="w-3.5 h-3.5 text-indigo-400" />
                            Posición (X, Y)
                          </span>
                          <button
                            type="button"
                            onClick={() => updateActiveSticker({ x: 50, y: 50 })}
                            className="text-[10px] text-indigo-400 hover:underline font-bold cursor-pointer"
                          >
                            Centrar Emoji
                          </button>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="text-[10px] font-bold text-slate-400 block mb-1">
                              Horizontal (X: {activeSticker.x}%)
                            </label>
                            <input
                              type="range"
                              min="0"
                              max="100"
                              value={activeSticker.x}
                              onChange={(e) => updateActiveSticker({ x: Number(e.target.value) })}
                              className="w-full accent-indigo-500 bg-slate-800 rounded-lg h-2 cursor-pointer"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-bold text-slate-400 block mb-1">
                              Vertical (Y: {activeSticker.y}%)
                            </label>
                            <input
                              type="range"
                              min="0"
                              max="100"
                              value={activeSticker.y}
                              onChange={(e) => updateActiveSticker({ y: Number(e.target.value) })}
                              className="w-full accent-indigo-500 bg-slate-800 rounded-lg h-2 cursor-pointer"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: FILTERS & ASPECT RATIOS */}
          {activeTab === 'filters' && (
            <div className="space-y-5">
              {/* Aspect Ratio Presets */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <Maximize2 className="w-3.5 h-3.5 text-indigo-400" />
                  {t.aspectRatioPresets}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'original', label: 'Original' },
                    { id: '1:1', label: '1:1 Cuadrado' },
                    { id: '4:3', label: '4:3 Clásico' },
                    { id: '16:9', label: '16:9 Ancho' },
                    { id: '9:16', label: '9:16 Story' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setAspectRatio(opt.id as AspectRatioOption)}
                      className={`py-2 px-3 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                        aspectRatio === opt.id
                          ? 'bg-indigo-600 text-white border-indigo-500'
                          : 'bg-[#0B0C10] text-slate-400 border-slate-800 hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Filters */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-indigo-400" />
                  {t.imageFilters}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    { id: 'none', label: 'Normal' },
                    { id: 'deepfried', label: '🔥 Deep Fried' },
                    { id: 'contrast', label: 'Alto Contraste' },
                    { id: 'grayscale', label: 'Escala de Grises' },
                    { id: 'vintage', label: 'Vintage' },
                    { id: 'sepia', label: 'Sepia' },
                  ].map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setFilter(f.id as CanvasFilter)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                        filter === f.id
                          ? 'bg-indigo-600 text-white border-indigo-500'
                          : 'bg-[#0B0C10] text-slate-400 border-slate-800 hover:text-white'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
