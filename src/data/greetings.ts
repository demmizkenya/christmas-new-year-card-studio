import {
  ColorSettings,
  FontFamilyId,
  TextAlignment,
  TypographySettings,
  getPaletteById,
} from './design';
import { TextLayoutMap } from './textLayout';

export type Occasion = 'christmas' | 'new-year';

export type RecipientCategory = 'learner' | 'tutor' | 'friend' | 'family';

export type TemplateCategory =
  | 'all'
  | 'editorial'
  | 'classic'
  | 'photographic'
  | 'modern';

export type TemplateId =
  | 'broadsheet'
  | 'midnight'
  | 'split'
  | 'diplomatic'
  | 'monograph'
  | 'marque'
  | 'parlor'
  | 'bauhaus'
  | 'atelier'
  | 'solstice'
  | 'candlelight'
  | 'nocturne'
  | 'goldfoil'
  | 'cantilever'
  | 'heirloom'
  | 'colonnade';

export interface TemplateDefinition {
  id: TemplateId;
  name: string;
  description: string;
  category: Exclude<TemplateCategory, 'all'>;
  defaultPaletteId: string;
  defaultAlign: TextAlignment;
  defaultFont: FontFamilyId;
  defaultSizes: {
    recipientSize: number;
    headlineSize: number;
    bodySize: number;
    footerSize: number;
  };
  defaultLetterSpacing: number;
  defaultWeight: TypographySettings['fontWeight'];
  usesLightMat?: boolean;
}

export interface GreetingOption {
  kicker: string;
  headline: string;
  body: string;
  closing: string;
}

export interface CardConfig {
  occasion: Occasion;
  category: RecipientCategory;
  recipientName: string;
  senderName: string;
  templateId: TemplateId;
  messageIndex: number;
  customMessage: string | null;
  paletteId: string;
  colors: ColorSettings;
  colorsCustomized: boolean;
  typography: TypographySettings;
  typographyCustomized: boolean;
  textLayouts: TextLayoutMap;
}

export function getSeasonYears(): { christmasYear: number; newYear: number } {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  if (month <= 1) {
    return { christmasYear: year - 1, newYear: year };
  }
  return { christmasYear: year, newYear: year + 1 };
}

export const OCCASIONS: { id: Occasion; label: string }[] = [
  { id: 'christmas', label: 'Christmas' },
  { id: 'new-year', label: 'New Year' },
];

export const RECIPIENT_CATEGORIES: { id: RecipientCategory; label: string }[] = [
  { id: 'learner', label: 'Learner' },
  { id: 'tutor', label: 'Tutor' },
  { id: 'friend', label: 'Friend' },
  { id: 'family', label: 'Family' },
];

export const TEMPLATE_CATEGORIES: { id: TemplateCategory; label: string }[] = [
  { id: 'all', label: 'All (16)' },
  { id: 'editorial', label: 'Editorial' },
  { id: 'classic', label: 'Classic' },
  { id: 'photographic', label: 'Photographic' },
  { id: 'modern', label: 'Modern' },
];

export const TEMPLATES: TemplateDefinition[] = [
  // Original 4 preserved templates
  {
    id: 'broadsheet',
    name: 'Classic Broadsheet',
    description: 'Centered letterpress frame on warm cream',
    category: 'classic',
    defaultPaletteId: 'ivory-gold',
    defaultAlign: 'center',
    defaultFont: 'cormorant',
    defaultSizes: { recipientSize: 27, headlineSize: 56, bodySize: 19, footerSize: 11 },
    defaultLetterSpacing: -0.01,
    defaultWeight: 'medium',
  },
  {
    id: 'midnight',
    name: 'Midnight Folio',
    description: 'Monumental numeral masthead on deep navy',
    category: 'editorial',
    defaultPaletteId: 'navy-champagne',
    defaultAlign: 'left',
    defaultFont: 'cormorant',
    defaultSizes: { recipientSize: 27, headlineSize: 56, bodySize: 19, footerSize: 11 },
    defaultLetterSpacing: -0.01,
    defaultWeight: 'medium',
  },
  {
    id: 'split',
    name: 'Gallery Split',
    description: 'Asymmetric navy spine paired with pure white',
    category: 'modern',
    defaultPaletteId: 'navy-champagne',
    defaultAlign: 'left',
    defaultFont: 'cormorant',
    defaultSizes: { recipientSize: 25, headlineSize: 48, bodySize: 18, footerSize: 11 },
    defaultLetterSpacing: -0.01,
    defaultWeight: 'bold',
    usesLightMat: true,
  },
  {
    id: 'diplomatic',
    name: 'Diplomatic Letter',
    description: 'Structured navy header with correspondence body',
    category: 'classic',
    defaultPaletteId: 'navy-champagne',
    defaultAlign: 'left',
    defaultFont: 'cormorant',
    defaultSizes: { recipientSize: 26, headlineSize: 52, bodySize: 19, footerSize: 11 },
    defaultLetterSpacing: -0.01,
    defaultWeight: 'medium',
    usesLightMat: true,
  },

  // 12 New Art-Directed Templates
  {
    id: 'monograph',
    name: 'Monograph',
    description: 'Minimalist editorial layout with wide margins',
    category: 'editorial',
    defaultPaletteId: 'ivory-gold',
    defaultAlign: 'left',
    defaultFont: 'playfair',
    defaultSizes: { recipientSize: 24, headlineSize: 50, bodySize: 17, footerSize: 11 },
    defaultLetterSpacing: -0.015,
    defaultWeight: 'medium',
  },
  {
    id: 'marque',
    name: 'Grand Marque',
    description: 'Luxury double-ruled typographic centerpiece',
    category: 'editorial',
    defaultPaletteId: 'midnight-gold',
    defaultAlign: 'center',
    defaultFont: 'playfair',
    defaultSizes: { recipientSize: 24, headlineSize: 58, bodySize: 17, footerSize: 11 },
    defaultLetterSpacing: 0.01,
    defaultWeight: 'medium',
  },
  {
    id: 'parlor',
    name: 'Classic Parlor',
    description: 'Traditional triple-bordered holiday card',
    category: 'classic',
    defaultPaletteId: 'red-ivory',
    defaultAlign: 'center',
    defaultFont: 'baskerville',
    defaultSizes: { recipientSize: 22, headlineSize: 42, bodySize: 16, footerSize: 11 },
    defaultLetterSpacing: 0.01,
    defaultWeight: 'regular',
  },
  {
    id: 'bauhaus',
    name: 'Grid Quartet',
    description: 'Contemporary geometric four-bay Swiss grid',
    category: 'modern',
    defaultPaletteId: 'charcoal-champagne',
    defaultAlign: 'left',
    defaultFont: 'jakarta',
    defaultSizes: { recipientSize: 22, headlineSize: 44, bodySize: 16, footerSize: 11 },
    defaultLetterSpacing: -0.02,
    defaultWeight: 'bold',
  },
  {
    id: 'atelier',
    name: 'Atelier Border',
    description: 'Wide tinted mat framing an ivory reading sheet',
    category: 'classic',
    defaultPaletteId: 'forest-white',
    defaultAlign: 'center',
    defaultFont: 'lora',
    defaultSizes: { recipientSize: 24, headlineSize: 46, bodySize: 17, footerSize: 11 },
    defaultLetterSpacing: 0.0,
    defaultWeight: 'medium',
    usesLightMat: true,
  },
  {
    id: 'solstice',
    name: 'Winter Solstice',
    description: 'Evergreen still-life photograph, full bleed',
    category: 'photographic',
    defaultPaletteId: 'forest-white',
    defaultAlign: 'center',
    defaultFont: 'cormorant',
    defaultSizes: { recipientSize: 25, headlineSize: 54, bodySize: 18, footerSize: 11 },
    defaultLetterSpacing: 0.0,
    defaultWeight: 'medium',
  },
  {
    id: 'candlelight',
    name: 'Hearth & Taper',
    description: 'Beeswax taper photograph on slate plaster',
    category: 'photographic',
    defaultPaletteId: 'navy-champagne',
    defaultAlign: 'center',
    defaultFont: 'playfair',
    defaultSizes: { recipientSize: 23, headlineSize: 48, bodySize: 17, footerSize: 11 },
    defaultLetterSpacing: 0.0,
    defaultWeight: 'medium',
  },
  {
    id: 'nocturne',
    name: 'Starlit Pine',
    description: 'Snow-dusted pine dusk photograph, full bleed',
    category: 'photographic',
    defaultPaletteId: 'midnight-gold',
    defaultAlign: 'left',
    defaultFont: 'lora',
    defaultSizes: { recipientSize: 23, headlineSize: 46, bodySize: 17, footerSize: 11 },
    defaultLetterSpacing: -0.01,
    defaultWeight: 'medium',
  },
  {
    id: 'goldfoil',
    name: 'Gilded Linen',
    description: 'Textured cotton paper with evergreen shadow',
    category: 'photographic',
    defaultPaletteId: 'ivory-gold',
    defaultAlign: 'center',
    defaultFont: 'cormorant',
    defaultSizes: { recipientSize: 26, headlineSize: 52, bodySize: 18, footerSize: 11 },
    defaultLetterSpacing: 0.0,
    defaultWeight: 'medium',
  },
  {
    id: 'cantilever',
    name: 'Cantilever',
    description: 'Modern asymmetrical offset overlapping panel',
    category: 'modern',
    defaultPaletteId: 'burgundy-cream',
    defaultAlign: 'left',
    defaultFont: 'dm-sans',
    defaultSizes: { recipientSize: 22, headlineSize: 44, bodySize: 16, footerSize: 11 },
    defaultLetterSpacing: -0.02,
    defaultWeight: 'bold',
    usesLightMat: true,
  },
  {
    id: 'heirloom',
    name: 'Heirloom Press',
    description: 'Traditional correspondence stationery composition',
    category: 'classic',
    defaultPaletteId: 'emerald-gold',
    defaultAlign: 'center',
    defaultFont: 'baskerville',
    defaultSizes: { recipientSize: 22, headlineSize: 40, bodySize: 16, footerSize: 11 },
    defaultLetterSpacing: 0.01,
    defaultWeight: 'regular',
  },
  {
    id: 'colonnade',
    name: 'Colonnade',
    description: 'Minimal architectural three-column rule bays',
    category: 'editorial',
    defaultPaletteId: 'royal-silver',
    defaultAlign: 'center',
    defaultFont: 'cormorant',
    defaultSizes: { recipientSize: 25, headlineSize: 52, bodySize: 18, footerSize: 11 },
    defaultLetterSpacing: 0.0,
    defaultWeight: 'medium',
  },
];

export function getTemplateById(id: TemplateId): TemplateDefinition {
  return TEMPLATES.find((t) => t.id === id) ?? TEMPLATES[0];
}

export function getTemplateDefaultDesign(id: TemplateId): {
  paletteId: string;
  colors: ColorSettings;
  typography: TypographySettings;
} {
  const tpl = getTemplateById(id);
  const palette = getPaletteById(tpl.defaultPaletteId);
  return {
    paletteId: palette.id,
    colors: { ...palette.colors },
    typography: {
      fontFamily: tpl.defaultFont,
      fontWeight: tpl.defaultWeight,
      letterSpacing: tpl.defaultLetterSpacing,
      lineHeight: 1.58,
      textAlign: tpl.defaultAlign,
      recipientSize: tpl.defaultSizes.recipientSize,
      headlineSize: tpl.defaultSizes.headlineSize,
      bodySize: tpl.defaultSizes.bodySize,
      footerSize: tpl.defaultSizes.footerSize,
    },
  };
}

export const GREETINGS: Record<Occasion, Record<RecipientCategory, GreetingOption[]>> = {
  christmas: {
    learner: [
      {
        kicker: "Season's Greetings",
        headline: 'Merry Christmas',
        body: 'Your dedication and curiosity throughout the year have been truly commendable. May this Christmas bring you peaceful rest, joyful celebrations, and renewed focus for every lesson ahead.',
        closing: 'Warmest wishes,',
      },
      {
        kicker: 'Holiday Note',
        headline: 'Merry Christmas',
        body: 'Every milestone you reached this year reflects steady effort and discipline. Wishing you a calm, bright Christmas filled with rest and proud moments with those closest to you.',
        closing: 'With encouragement,',
      },
      {
        kicker: 'Warm Wishes',
        headline: 'Joy and Peace',
        body: 'Thank you for approaching each day ready to learn and grow. May the festive season surround you with comfort, gratitude, and bright promise for the coming term.',
        closing: 'Kind regards,',
      },
    ],
    tutor: [
      {
        kicker: 'With Gratitude',
        headline: 'Merry Christmas',
        body: 'Thank you for your patience, clarity, and unwavering guidance this year. May your Christmas be restful, warm, and surrounded by the same kindness you bring to every session.',
        closing: 'With sincere thanks,',
      },
      {
        kicker: "Season's Greetings",
        headline: 'Warmest Christmas',
        body: 'Your mentorship has turned demanding subjects into lasting confidence. Wishing you a peaceful holiday season filled with quiet mornings, good company, and well-earned rest.',
        closing: 'With appreciation,',
      },
      {
        kicker: 'Holiday Appreciation',
        headline: 'Merry Christmas',
        body: 'Thoughtful teaching leaves a mark that lasts well beyond the classroom. May this Christmas bring deep rest, celebration, and joyful moments with your family and friends.',
        closing: 'Gratefully yours,',
      },
    ],
    friend: [
      {
        kicker: "Season's Greetings",
        headline: 'Merry Christmas',
        body: 'Wishing you a season rich with laughter, honest conversation, and moments that linger long after December ends. Thank you for being such a steady and thoughtful friend.',
        closing: 'Warmly always,',
      },
      {
        kicker: 'Holiday Greetings',
        headline: 'Joyful Christmas',
        body: 'May your home be filled with calm, your table with good company, and your days with simple pleasures. I am grateful to share another year of friendship with you.',
        closing: 'With warmest wishes,',
      },
      {
        kicker: 'Warm Wishes',
        headline: 'Merry Christmas',
        body: 'Here is to unhurried evenings, meaningful stories, and memories made together. Wishing you and your loved ones peace, comfort, and quiet joy this Christmas.',
        closing: 'All my best,',
      },
    ],
    family: [
      {
        kicker: 'With Gratitude',
        headline: 'Merry Christmas',
        body: 'No distance or passing season ever dims how deeply our family matters. May this Christmas bring our home lasting peace, good health, and cherished time together.',
        closing: 'With love always,',
      },
      {
        kicker: "Season's Greetings",
        headline: 'Blessed Christmas',
        body: 'Thank you for the strength, laughter, and steady support you share every day. Wishing everyone in our family a gentle, joyful holiday filled with lasting memories.',
        closing: 'Forever grateful,',
      },
      {
        kicker: 'Home and Family',
        headline: 'Merry Christmas',
        body: 'As we reflect on another year, my greatest blessing remains all of you. May this festive season bring warmth to every corner of your home and serenity to your days.',
        closing: 'With all my love,',
      },
    ],
  },
  'new-year': {
    learner: [
      {
        kicker: 'Looking Ahead',
        headline: 'Happy New Year',
        body: 'A fresh chapter awaits, filled with new discoveries and well-earned progress. May this new year reward your hard work with clarity, steady confidence, and remarkable achievements.',
        closing: 'With every good wish,',
      },
      {
        kicker: 'New Beginnings',
        headline: 'Happy New Year',
        body: 'Step into the year ahead proud of everything you have already accomplished. Wishing you clear goals, purposeful mornings, and success in every examination and endeavour.',
        closing: 'Best wishes,',
      },
      {
        kicker: 'Wishes for Growth',
        headline: 'Prosperous New Year',
        body: 'May every challenge become a stepping stone and every effort yield lasting progress. Wishing you good health, sharp focus, and a truly fulfilling year ahead.',
        closing: 'Warmest regards,',
      },
    ],
    tutor: [
      {
        kicker: 'With Appreciation',
        headline: 'Happy New Year',
        body: 'Thank you for shaping minds with care and high standards throughout the past year. Wishing you a new year brimming with health, fulfilment, and inspiring milestones.',
        closing: 'With deep respect,',
      },
      {
        kicker: 'New Beginnings',
        headline: 'Prosperous New Year',
        body: 'Your commitment to teaching makes a quiet, enduring difference every day. May the year ahead bring rewarding projects, peaceful balance, and well-deserved joy.',
        closing: 'With warm gratitude,',
      },
      {
        kicker: 'Wishes Ahead',
        headline: 'Happy New Year',
        body: 'May this new year return to you a measure of the patience, encouragement, and insight you generously share. Wishing you continued success and happiness.',
        closing: 'Sincerely yours,',
      },
    ],
    friend: [
      {
        kicker: 'To New Chapters',
        headline: 'Happy New Year',
        body: 'Here is to twelve fresh months of thoughtful plans, good health, and shared memories. May the coming year bring you serene days and every success you hope for.',
        closing: 'With warmest wishes,',
      },
      {
        kicker: 'Warm Wishes',
        headline: 'Happy New Year',
        body: 'Grateful to walk into another year with a friend like you beside me. May your calendar be filled with moments that genuinely matter and ambitions brought to life.',
        closing: 'Warmly,',
      },
      {
        kicker: 'New Beginnings',
        headline: 'A Bright New Year',
        body: 'May the year ahead bring unexpected kindness, open doors, and generous room for rest and celebration. Wishing you steady joy in every single month.',
        closing: 'All the very best,',
      },
    ],
    family: [
      {
        kicker: 'Together Always',
        headline: 'Happy New Year',
        body: 'May this new year bless our family with lasting health, steady peace, and abundant grace. Thank you for being a constant anchor through every season.',
        closing: 'With all my love,',
      },
      {
        kicker: 'New Chapter',
        headline: 'Blessed New Year',
        body: 'Looking forward to another year of shared meals, honest conversations, and milestones celebrated side by side. Wishing everyone in our family joy and prosperity.',
        closing: 'Love always,',
      },
      {
        kicker: 'Warmest Wishes',
        headline: 'Happy New Year',
        body: 'As one year closes and another begins, my wish for us is simple: calm days, strong health, and homes always open to laughter and grace.',
        closing: 'Forever yours,',
      },
    ],
  },
};

const initialDesign = getTemplateDefaultDesign('broadsheet');

export const DEFAULT_CONFIG: CardConfig = {
  occasion: 'christmas',
  category: 'friend',
  recipientName: '',
  senderName: '',
  templateId: 'broadsheet',
  messageIndex: 0,
  customMessage: null,
  paletteId: initialDesign.paletteId,
  colors: initialDesign.colors,
  colorsCustomized: false,
  typography: initialDesign.typography,
  typographyCustomized: false,
  textLayouts: {},
};

export function getActiveGreeting(config: CardConfig): GreetingOption {
  const list = GREETINGS[config.occasion][config.category];
  const base = list[config.messageIndex % list.length] ?? list[0];
  return {
    ...base,
    body:
      config.customMessage !== null && config.customMessage.trim().length > 0
        ? config.customMessage.trim()
        : base.body,
  };
}

export function getRecipientSalutation(
  name: string,
  category: RecipientCategory,
): string {
  const trimmed = name.trim();
  if (trimmed.length > 0) {
    return `Dear ${trimmed},`;
  }
  const fallbacks: Record<RecipientCategory, string> = {
    learner: 'Dear Learner,',
    tutor: 'Dear Tutor,',
    friend: 'Dear Friend,',
    family: 'Dearest Family,',
  };
  return fallbacks[category];
}

export function getSeasonYear(occasion: Occasion): number {
  const { christmasYear, newYear } = getSeasonYears();
  return occasion === 'christmas' ? christmasYear : newYear;
}

export function getEditionLabel(occasion: Occasion): string {
  const year = getSeasonYear(occasion);
  return occasion === 'christmas' ? `Christmas ${year}` : `New Year ${year}`;
}

export function getCategoryLabel(category: RecipientCategory): string {
  return category.charAt(0).toUpperCase() + category.slice(1);
}
