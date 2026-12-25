import { FontFamilyId, TextAlignment } from './design';

export type TextWrapMode = 'single' | 'multi' | 'auto';

export type TextElementKey =
  | 'kicker'
  | 'headline'
  | 'recipient'
  | 'body'
  | 'closing'
  | 'sender'
  | 'footer';

export interface ElementTextLayout {
  wrapMode: TextWrapMode;
  /** Container width as a percentage of the element's safe template slot (50 - 100) */
  containerWidthPct: number;
  fontSizeOverride: number | null;
  fontFamilyOverride: FontFamilyId | null;
  letterSpacingOverride: number | null;
  lineHeightOverride: number | null;
  textAlignOverride: TextAlignment | null;
  /** Optional direct text override (used for kicker, headline, closing, footer; recipient/body/sender stay synced with Content inputs) */
  textOverride: string | null;
}

export type TextLayoutMap = Partial<Record<TextElementKey, ElementTextLayout>>;

export interface TextElementMeta {
  key: TextElementKey;
  label: string;
  defaultWrapMode: TextWrapMode;
  minFontSize: number;
  maxFontSize: number;
  /** Minimum readable size when auto-shrinking in Single Line mode */
  singleLineMinSize: number;
  multilineInput: boolean;
  helperText: string;
}

export const TEXT_ELEMENTS: TextElementMeta[] = [
  {
    key: 'recipient',
    label: 'Greeting',
    defaultWrapMode: 'single',
    minFontSize: 14,
    maxFontSize: 48,
    singleLineMinSize: 12,
    multilineInput: true,
    helperText: 'Keep "Dear Friends," on one line or press Enter for multiple lines.',
  },
  {
    key: 'headline',
    label: 'Title',
    defaultWrapMode: 'auto',
    minFontSize: 24,
    maxFontSize: 78,
    singleLineMinSize: 18,
    multilineInput: true,
    helperText: 'Main seasonal headline (e.g. Merry Christmas, Happy New Year).',
  },
  {
    key: 'kicker',
    label: 'Eyebrow',
    defaultWrapMode: 'single',
    minFontSize: 8,
    maxFontSize: 20,
    singleLineMinSize: 8,
    multilineInput: false,
    helperText: 'Short subtitle displayed above the main title.',
  },
  {
    key: 'body',
    label: 'Body Message',
    defaultWrapMode: 'multi',
    minFontSize: 12,
    maxFontSize: 28,
    singleLineMinSize: 10,
    multilineInput: true,
    helperText: 'Press Enter for manual line breaks, or switch to Automatic Wrapping.',
  },
  {
    key: 'closing',
    label: 'Closing',
    defaultWrapMode: 'single',
    minFontSize: 11,
    maxFontSize: 28,
    singleLineMinSize: 10,
    multilineInput: true,
    helperText: 'Closing lead-in (e.g. Warmly, Best wishes, With love).',
  },
  {
    key: 'sender',
    label: 'Signature',
    defaultWrapMode: 'single',
    minFontSize: 13,
    maxFontSize: 36,
    singleLineMinSize: 11,
    multilineInput: true,
    helperText: 'Sender name or sign-off line.',
  },
  {
    key: 'footer',
    label: 'Footer Text',
    defaultWrapMode: 'single',
    minFontSize: 8,
    maxFontSize: 20,
    singleLineMinSize: 8,
    multilineInput: false,
    helperText: 'Date and recipient designation displayed at the bottom.',
  },
];

export const WRAP_MODE_OPTIONS: { id: TextWrapMode; label: string }[] = [
  { id: 'single', label: 'Single Line' },
  { id: 'multi', label: 'Multiple Lines' },
  { id: 'auto', label: 'Auto Wrap' },
];

export function getTextElementMeta(key: TextElementKey): TextElementMeta {
  return TEXT_ELEMENTS.find((el) => el.key === key) ?? TEXT_ELEMENTS[0];
}

export function createDefaultElementLayout(key: TextElementKey): ElementTextLayout {
  const meta = getTextElementMeta(key);
  return {
    wrapMode: meta.defaultWrapMode,
    containerWidthPct: 100,
    fontSizeOverride: null,
    fontFamilyOverride: null,
    letterSpacingOverride: null,
    lineHeightOverride: null,
    textAlignOverride: null,
    textOverride: null,
  };
}

export function getElementLayout(
  map: TextLayoutMap | undefined,
  key: TextElementKey,
): ElementTextLayout {
  return map?.[key] ?? createDefaultElementLayout(key);
}

/**
 * Formats text according to the user's selected wrap mode without hardcoding
 * any specific phrases.
 * - 'single': collapses any line breaks into single spaces.
 * - 'multi': preserves exact manual newlines.
 * - 'auto': collapses excess manual breaks to natural flowing paragraphs.
 */
export function applyWrapModeToText(text: string, mode: TextWrapMode): string {
  if (mode === 'single') {
    return text.replace(/\s*\r?\n\s*/g, ' ').replace(/\s{2,}/g, ' ').trim();
  }
  if (mode === 'auto') {
    return text
      .split(/\r?\n\s*\r?\n/)
      .map((para) => para.replace(/\s*\r?\n\s*/g, ' ').trim())
      .join('\n\n');
  }
  return text;
}
