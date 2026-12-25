import { getFontEmbedCSS, toPng } from 'html-to-image';
import {
  CardConfig,
  getActiveGreeting,
  getRecipientSalutation,
} from '../data/greetings';

export const EXPORT_WIDTH = 600;
export const EXPORT_HEIGHT = 750;
export const EXPORT_PIXEL_RATIO = 2; // Exact 1200 x 1500 px PNG output

let cachedFontEmbedCss: string | null = null;

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);
}

export function getCardFilename(config: CardConfig): string {
  const occasionSlug = config.occasion === 'christmas' ? 'christmas' : 'new-year';
  const targetSlug = slugify(config.recipientName || config.category);
  return `${occasionSlug}-${config.templateId}-${targetSlug || 'greeting'}.png`;
}

function waitForAnimationFrames(count = 2): Promise<void> {
  return new Promise((resolve) => {
    let remaining = count;
    const step = () => {
      remaining -= 1;
      if (remaining <= 0) resolve();
      else requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

export async function waitForCardFonts(): Promise<void> {
  if (typeof document === 'undefined' || !('fonts' in document)) return;
  try {
    await Promise.all([
      document.fonts.load('400 20px "Cormorant Garamond"'),
      document.fonts.load('500 48px "Cormorant Garamond"'),
      document.fonts.load('700 48px "Cormorant Garamond"'),
      document.fonts.load('italic 400 20px "Cormorant Garamond"'),
      document.fonts.load('italic 500 28px "Cormorant Garamond"'),
      document.fonts.load('400 20px "Playfair Display"'),
      document.fonts.load('500 48px "Playfair Display"'),
      document.fonts.load('700 48px "Playfair Display"'),
      document.fonts.load('italic 400 20px "Playfair Display"'),
      document.fonts.load('400 20px "Lora"'),
      document.fonts.load('500 48px "Lora"'),
      document.fonts.load('700 48px "Lora"'),
      document.fonts.load('italic 400 20px "Lora"'),
      document.fonts.load('400 20px "Libre Baskerville"'),
      document.fonts.load('700 48px "Libre Baskerville"'),
      document.fonts.load('italic 400 20px "Libre Baskerville"'),
      document.fonts.load('400 18px "Plus Jakarta Sans"'),
      document.fonts.load('500 24px "Plus Jakarta Sans"'),
      document.fonts.load('600 12px "Plus Jakarta Sans"'),
      document.fonts.load('700 44px "Plus Jakarta Sans"'),
      document.fonts.load('400 18px "DM Sans"'),
      document.fonts.load('500 24px "DM Sans"'),
      document.fonts.load('700 44px "DM Sans"'),
    ]);
    await document.fonts.ready;
  } catch {
    // Allow export to proceed with loaded fallback faces
  }
}

async function waitForImagesInNode(node: HTMLElement): Promise<void> {
  const images = Array.from(node.querySelectorAll('img'));
  await Promise.all(
    images.map(async (img) => {
      if (!img.complete) {
        await new Promise<void>((resolve) => {
          img.addEventListener('load', () => resolve(), { once: true });
          img.addEventListener('error', () => resolve(), { once: true });
        });
      }
      if (typeof img.decode === 'function') {
        try {
          await img.decode();
        } catch {
          // Ignore decode failures for graceful fallback
        }
      }
    }),
  );
}

async function resolveFontEmbedCss(node: HTMLElement): Promise<string | undefined> {
  if (cachedFontEmbedCss) return cachedFontEmbedCss;
  try {
    const css = await getFontEmbedCSS(node);
    if (css && css.trim().length > 0) {
      cachedFontEmbedCss = css;
      return css;
    }
  } catch {
    // Cross-origin font sheet access blocked in some sandboxes
  }
  return undefined;
}

export async function exportCardNodeToPng(
  node: HTMLElement,
  config: CardConfig,
): Promise<string> {
  await waitForCardFonts();
  await waitForImagesInNode(node);
  await waitForAnimationFrames(2);

  const fontEmbedCSS = await resolveFontEmbedCss(node);

  const baseOptions = {
    width: EXPORT_WIDTH,
    height: EXPORT_HEIGHT,
    canvasWidth: EXPORT_WIDTH * EXPORT_PIXEL_RATIO,
    canvasHeight: EXPORT_HEIGHT * EXPORT_PIXEL_RATIO,
    pixelRatio: EXPORT_PIXEL_RATIO,
    cacheBust: false,
    style: {
      transform: 'none',
      margin: '0',
      opacity: '1',
      top: '0',
      left: '0',
    },
  };

  let dataUrl: string;
  try {
    dataUrl = await toPng(node, {
      ...baseOptions,
      ...(fontEmbedCSS ? { fontEmbedCSS } : {}),
    });
  } catch {
    // Fallback without font embedding only if sandbox forbids reading stylesheet rules
    dataUrl = await toPng(node, {
      ...baseOptions,
      skipFonts: true,
    });
  }

  const filename = getCardFilename(config);
  const link = document.createElement('a');
  link.download = filename;
  link.href = dataUrl;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  return filename;
}

export function buildWhatsAppUrl(config: CardConfig): string {
  const greeting = getActiveGreeting(config);
  const layouts = config.textLayouts ?? {};
  const headline = (layouts.headline?.textOverride ?? greeting.headline)
    .replace(/\r?\n/g, ' ')
    .trim();
  const salutation = (
    layouts.recipient?.textOverride ??
    getRecipientSalutation(config.recipientName, config.category)
  )
    .replace(/\r?\n/g, ' ')
    .trim();
  const closing = (layouts.closing?.textOverride ?? greeting.closing).trim();
  const lines = [
    headline,
    '',
    salutation,
    greeting.body,
    '',
    closing,
    ...(config.senderName.trim() ? [config.senderName.trim()] : []),
  ];
  return `https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function openWhatsAppShare(config: CardConfig): void {
  const url = buildWhatsAppUrl(config);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}
