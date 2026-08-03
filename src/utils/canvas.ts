import { TextOverlay, StickerItem, CanvasFilter, AspectRatioOption } from '../types';

interface RenderOptions {
  canvas: HTMLCanvasElement;
  image: HTMLImageElement;
  textOverlays: TextOverlay[];
  stickers: StickerItem[];
  filter: CanvasFilter;
  aspectRatio: AspectRatioOption;
  activeOverlayId?: string | null;
  activeStickerId?: string | null;
}

/**
 * Draws wrapped text on canvas with outline/stroke and fill.
 */
function drawTextWithStroke(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  strokeWidth: number,
  strokeStyle: string,
  fillStyle: string,
  isUppercase: boolean
) {
  const displayText = isUppercase ? text.toUpperCase() : text;
  const words = displayText.split(' ');
  const lines: string[] = [];
  let currentLine = '';

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && i > 0) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }
  if (currentLine) {
    lines.push(currentLine);
  }

  // Draw lines centered relative to y
  const totalHeight = lines.length * lineHeight;
  let startY = y - totalHeight / 2 + lineHeight / 2;

  lines.forEach((line) => {
    if (strokeWidth > 0) {
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = strokeWidth;
      ctx.lineJoin = 'miter';
      ctx.miterLimit = 2;
      ctx.strokeText(line, x, startY);
    }
    ctx.fillStyle = fillStyle;
    ctx.fillText(line, x, startY);
    startY += lineHeight;
  });
}

export function renderMemeCanvas({
  canvas,
  image,
  textOverlays,
  stickers,
  filter,
  aspectRatio,
  activeOverlayId,
  activeStickerId,
}: RenderOptions): void {
  const ctx = canvas.getContext('2d');
  if (!ctx || !image) return;

  // Determine output canvas width/height based on aspect ratio
  let targetWidth = image.naturalWidth || 800;
  let targetHeight = image.naturalHeight || 800;

  // Clamp max dimensions to maintain quality and performance
  const maxDim = 1200;
  if (targetWidth > maxDim || targetHeight > maxDim) {
    const scale = maxDim / Math.max(targetWidth, targetHeight);
    targetWidth = Math.round(targetWidth * scale);
    targetHeight = Math.round(targetHeight * scale);
  }

  if (aspectRatio === '1:1') {
    const size = Math.max(targetWidth, targetHeight);
    targetWidth = size;
    targetHeight = size;
  } else if (aspectRatio === '4:3') {
    targetWidth = 800;
    targetHeight = 600;
  } else if (aspectRatio === '16:9') {
    targetWidth = 960;
    targetHeight = 540;
  } else if (aspectRatio === '9:16') {
    targetWidth = 540;
    targetHeight = 960;
  }

  canvas.width = targetWidth;
  canvas.height = targetHeight;

  // Clear canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Filter application
  ctx.save();
  if (filter === 'grayscale') {
    ctx.filter = 'grayscale(100%)';
  } else if (filter === 'sepia') {
    ctx.filter = 'sepia(100%)';
  } else if (filter === 'contrast') {
    ctx.filter = 'contrast(160%) brightness(105%)';
  } else if (filter === 'deepfried') {
    ctx.filter = 'saturate(400%) contrast(200%) brightness(110%) sharpness(200%)';
  } else if (filter === 'vintage') {
    ctx.filter = 'sepia(40%) contrast(120%) brightness(90%) hue-rotate(-10deg)';
  } else if (filter === 'invert') {
    ctx.filter = 'invert(100%)';
  } else {
    ctx.filter = 'none';
  }

  // Draw background image centered with cover scaling
  const imgAspect = image.naturalWidth / image.naturalHeight;
  const canvasAspect = canvas.width / canvas.height;

  let renderW = canvas.width;
  let renderH = canvas.height;
  let renderX = 0;
  let renderY = 0;

  if (imgAspect > canvasAspect) {
    renderH = canvas.height;
    renderW = canvas.height * imgAspect;
    renderX = (canvas.width - renderW) / 2;
  } else {
    renderW = canvas.width;
    renderH = canvas.width / imgAspect;
    renderY = (canvas.height - renderH) / 2;
  }

  ctx.drawImage(image, renderX, renderY, renderW, renderH);
  ctx.restore();

  // Draw stickers
  stickers.forEach((sticker) => {
    ctx.save();
    const px = (sticker.x / 100) * canvas.width;
    const py = (sticker.y / 100) * canvas.height;

    // Scale font size proportionally to canvas width
    const baseScale = canvas.width / 600;
    const scaledSize = Math.round(sticker.size * baseScale);

    ctx.translate(px, py);
    ctx.rotate((sticker.rotation * Math.PI) / 180);
    if (sticker.flipX) {
      ctx.scale(-1, 1);
    }

    if (sticker.type === 'emoji') {
      ctx.font = `${scaledSize}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(sticker.content, 0, 0);
    }

    // Selection box if active sticker
    if (activeStickerId === sticker.id) {
      const boxPad = scaledSize * 0.6;
      ctx.strokeStyle = '#818cf8'; // indigo-400
      ctx.lineWidth = 2 * baseScale;
      ctx.setLineDash([6 * baseScale, 4 * baseScale]);
      ctx.strokeRect(-boxPad, -boxPad, boxPad * 2, boxPad * 2);
    }

    ctx.restore();
  });

  // Draw text overlays
  textOverlays.forEach((overlay) => {
    ctx.save();
    const px = (overlay.x / 100) * canvas.width;
    const py = (overlay.y / 100) * canvas.height;

    ctx.translate(px, py);
    ctx.rotate((overlay.rotation * Math.PI) / 180);
    ctx.globalAlpha = overlay.opacity;

    // Scale font size proportionally to canvas width
    const baseScale = canvas.width / 600;
    const scaledFontSize = Math.round(overlay.fontSize * baseScale);

    ctx.font = `${overlay.isBold ? 'bold ' : ''}${scaledFontSize}px "${overlay.fontFamily}", Impact, Arial, sans-serif`;
    ctx.textAlign = overlay.alignment;
    ctx.textBaseline = 'middle';

    const maxTextWidth = canvas.width * 0.92;
    const lineHeight = scaledFontSize * 1.15;
    const strokeWidth = overlay.strokeWidth * baseScale;

    drawTextWithStroke(
      ctx,
      overlay.text,
      0,
      0,
      maxTextWidth,
      lineHeight,
      strokeWidth,
      overlay.strokeStyle,
      overlay.fillStyle,
      overlay.isUppercase
    );

    // If active item, draw a subtle selection box frame
    if (activeOverlayId === overlay.id) {
      const metrics = ctx.measureText(overlay.text.toUpperCase());
      const boxW = Math.min(metrics.width + 20, maxTextWidth);
      const boxH = scaledFontSize * 1.3;

      ctx.strokeStyle = '#3b82f6'; // Tailwind blue-500
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      ctx.strokeRect(-boxW / 2, -boxH / 2, boxW, boxH);
    }

    ctx.restore();
  });
}

/**
 * Downloads canvas as image file
 */
export function downloadCanvasImage(canvas: HTMLCanvasElement, filename = 'meme-magic.png') {
  const link = document.createElement('a');
  link.download = filename;
  link.href = canvas.toDataURL('image/png', 0.95);
  link.click();
}

/**
 * Copies canvas image to clipboard if supported
 */
export async function copyCanvasToClipboard(canvas: HTMLCanvasElement): Promise<boolean> {
  try {
    return new Promise((resolve) => {
      canvas.toBlob(async (blob) => {
        if (!blob) {
          resolve(false);
          return;
        }
        try {
          await navigator.clipboard.write([
            new ClipboardItem({
              [blob.type]: blob,
            }),
          ]);
          resolve(true);
        } catch (err) {
          console.error('Clipboard write error:', err);
          resolve(false);
        }
      }, 'image/png');
    });
  } catch (err) {
    console.error('Clipboard error:', err);
    return false;
  }
}
