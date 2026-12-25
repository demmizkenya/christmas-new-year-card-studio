import { toPng } from 'html-to-image';
import {
  CardConfig,
  getActiveGreeting,
  getRecipientSalutation,
} from '../data/greetings';

export const EXPORT_WIDTH = 600;
export const EXPORT_HEIGHT = 750;
export const EXPORT_PIXEL_RATIO = 2; // Produces exact 1200 x 1500 px PNG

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
  return `${occasionSlug}-card-${targetSlug || 'greeting'}.png`;
}

export async function waitForCardFonts(): Promise<void> {
  if (typeof document === 'undefined' || !('fonts' in document)) return;
  try {
    await Promise.all([
      document.fonts.load('400 20px "Cormorant Garamond"'),
      document.fonts.load('500 48px "Cormorant Garamond"'),
      document.fonts.load('600 48px "Cormorant Garamond"'),
      document.fonts.load('italic 400 24px "Cormorant Garamond"'),
      document.fonts.load('500 12px "Plus Jakarta Sans"'),
      document.fonts.load('600 12px "Plus Jakarta Sans"'),
    ]);
    await document.fonts.ready;
  } catch {
    // Allow export to proceed with loaded fallback faces
  }
}

export async function exportCardNodeToPng(
  node: HTMLElement,
  config: CardConfig,
): Promise<string> {
  await waitForCardFonts();

  let dataUrl: string;
  try {
    dataUrl = await toPng(node, {
      width: EXPORT_WIDTH,
      height: EXPORT_HEIGHT,
      pixelRatio: EXPORT_PIXEL_RATIO,
      cacheBust: true,
    });
  } catch {
    // Fallback if cross-origin stylesheet font reading is restricted by browser sandbox
    dataUrl = await toPng(node, {
      width: EXPORT_WIDTH,
      height: EXPORT_HEIGHT,
      pixelRatio: EXPORT_PIXEL_RATIO,
      cacheBust: true,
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
  const salutation = getRecipientSalutation(config.recipientName, config.category);
  const lines = [
    greeting.headline,
    '',
    salutation,
    greeting.body,
    '',
    greeting.closing,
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
