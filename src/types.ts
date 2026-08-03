export interface MemeTemplate {
  id: string;
  name: string;
  url: string;
  category: 'Classic' | 'Work & Tech' | 'Animals' | 'Reaction' | 'Trending';
  defaultTopText?: string;
  defaultBottomText?: string;
  tags: string[];
}

export interface TextOverlay {
  id: string;
  text: string;
  x: number; // percentage (0 - 100)
  y: number; // percentage (0 - 100)
  fontSize: number; // in pixels (e.g. 40)
  fontFamily: string; // 'Impact', 'Inter', 'Comic Sans MS', 'Bebas Neue', 'Permanent Marker'
  fillStyle: string; // hex color
  strokeStyle: string; // stroke color
  strokeWidth: number; // stroke width px
  alignment: 'left' | 'center' | 'right';
  isUppercase: boolean;
  isBold: boolean;
  opacity: number;
  rotation: number; // degrees
}

export interface StickerItem {
  id: string;
  type: 'emoji' | 'image';
  content: string; // emoji character or SVG/image data URL
  x: number; // percentage
  y: number; // percentage
  size: number; // size in px
  rotation: number;
  flipX?: boolean;
}

export interface MagicCaptionOption {
  topText: string;
  bottomText: string;
  fullCaption: string;
  explanation: string;
  vibeTag: string;
}

export interface SavedMeme {
  id: string;
  name: string;
  dataUrl: string;
  createdAt: string;
  templateName?: string;
}

export type CanvasFilter = 'none' | 'grayscale' | 'sepia' | 'contrast' | 'deepfried' | 'vintage' | 'invert';

export type AspectRatioOption = 'original' | '1:1' | '4:3' | '16:9' | '9:16';
