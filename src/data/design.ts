export type FontFamilyId =
  | 'cormorant'
  | 'playfair'
  | 'lora'
  | 'baskerville'
  | 'jakarta'
  | 'dm-sans';

export type FontWeightOption = 'regular' | 'medium' | 'bold';

export type TextAlignment = 'left' | 'center' | 'right';

export interface FontFamilyOption {
  id: FontFamilyId;
  label: string;
  category: 'Serif' | 'Sans-serif';
  cssFamily: string;
}

export const FONT_FAMILIES: FontFamilyOption[] = [
  {
    id: 'cormorant',
    label: 'Cormorant Garamond',
    category: 'Serif',
    cssFamily: '"Cormorant Garamond", Georgia, "Times New Roman", serif',
  },
  {
    id: 'playfair',
    label: 'Playfair Display',
    category: 'Serif',
    cssFamily: '"Playfair Display", Georgia, "Times New Roman", serif',
  },
  {
    id: 'lora',
    label: 'Lora',
    category: 'Serif',
    cssFamily: '"Lora", Georgia, "Times New Roman", serif',
  },
  {
    id: 'baskerville',
    label: 'Libre Baskerville',
    category: 'Serif',
    cssFamily: '"Libre Baskerville", Georgia, "Times New Roman", serif',
  },
  {
    id: 'jakarta',
    label: 'Plus Jakarta Sans',
    category: 'Sans-serif',
    cssFamily: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
  },
  {
    id: 'dm-sans',
    label: 'DM Sans',
    category: 'Sans-serif',
    cssFamily: '"DM Sans", system-ui, -apple-system, sans-serif',
  },
];

export const FONT_WEIGHT_OPTIONS: {
  id: FontWeightOption;
  label: string;
  value: number;
}[] = [
  { id: 'regular', label: 'Regular', value: 400 },
  { id: 'medium', label: 'Medium', value: 500 },
  { id: 'bold', label: 'Bold', value: 700 },
];

export const TEXT_ALIGNMENT_OPTIONS: {
  id: TextAlignment;
  label: string;
}[] = [
  { id: 'left', label: 'Left' },
  { id: 'center', label: 'Center' },
  { id: 'right', label: 'Right' },
];

export interface TypographySettings {
  fontFamily: FontFamilyId;
  fontWeight: FontWeightOption;
  letterSpacing: number; // in em, e.g. -0.02 to 0.14
  lineHeight: number; // body line-height ratio (1.15 - 2.2)
  textAlign: TextAlignment;
  recipientSize: number; // px (18 - 40)
  headlineSize: number; // px (34 - 72)
  bodySize: number; // px (14 - 24)
  footerSize: number; // px (10 - 20)
}

export interface ColorSettings {
  bg: string;
  primary: string;
  secondary: string;
  accent: string;
}

export interface ColorPalettePreset {
  id: string;
  name: string;
  colors: ColorSettings;
}

export const COLOR_PALETTES: ColorPalettePreset[] = [
  {
    id: 'navy-champagne',
    name: 'Navy & Champagne Gold',
    colors: {
      bg: '#0E1D34',
      primary: '#FFFFFF',
      secondary: '#DFD7C6',
      accent: '#C7A668',
    },
  },
  {
    id: 'ivory-gold',
    name: 'Ivory & Antique Gold',
    colors: {
      bg: '#FAF6EE',
      primary: '#0E1D34',
      secondary: '#324156',
      accent: '#9C7835',
    },
  },
  {
    id: 'burgundy-cream',
    name: 'Burgundy & Cream',
    colors: {
      bg: '#4C1A24',
      primary: '#FAF6EE',
      secondary: '#E6D6C5',
      accent: '#C9A46B',
    },
  },
  {
    id: 'forest-white',
    name: 'Forest Green & Warm White',
    colors: {
      bg: '#173227',
      primary: '#F9F7F2',
      secondary: '#D2DBD4',
      accent: '#C2A265',
    },
  },
  {
    id: 'royal-silver',
    name: 'Royal Blue & Silver',
    colors: {
      bg: '#1A3461',
      primary: '#FFFFFF',
      secondary: '#D5DCE8',
      accent: '#B3BDD0',
    },
  },
  {
    id: 'midnight-gold',
    name: 'Midnight Blue & Gold',
    colors: {
      bg: '#091425',
      primary: '#F8F4EC',
      secondary: '#D0C8B8',
      accent: '#D4B16A',
    },
  },
  {
    id: 'blush-champagne',
    name: 'Soft Blush & Champagne',
    colors: {
      bg: '#F6ECE8',
      primary: '#2B1F22',
      secondary: '#5C4A4F',
      accent: '#A98350',
    },
  },
  {
    id: 'red-ivory',
    name: 'Classic Red & Ivory',
    colors: {
      bg: '#7A1E22',
      primary: '#FAF6EE',
      secondary: '#E9DDD1',
      accent: '#D0B072',
    },
  },
  {
    id: 'emerald-gold',
    name: 'Emerald & Gold',
    colors: {
      bg: '#0D3B2E',
      primary: '#FAF7F0',
      secondary: '#CEE0D8',
      accent: '#CAA45C',
    },
  },
  {
    id: 'charcoal-champagne',
    name: 'Charcoal & Champagne',
    colors: {
      bg: '#202226',
      primary: '#FAF8F4',
      secondary: '#CECBC3',
      accent: '#C7A668',
    },
  },
];

export const TEMPLATE_PHOTOS = {
  solstice: '/src/assets/images/card_winter_solstice_1798203453039.jpg',
  candlelight: '/src/assets/images/card_beeswax_taper_1798203455055.jpg',
  nocturne: '/src/assets/images/card_starlit_pine_1798203454062.jpg',
  goldfoil: '/src/assets/images/card_gilded_linen_1798203455167.jpg',
} as const;

export function getFontCssFamily(id: FontFamilyId): string {
  return (
    FONT_FAMILIES.find((font) => font.id === id)?.cssFamily ??
    FONT_FAMILIES[0].cssFamily
  );
}

export function getFontWeightValue(id: FontWeightOption): number {
  return FONT_WEIGHT_OPTIONS.find((w) => w.id === id)?.value ?? 500;
}

export function getPaletteById(id: string): ColorPalettePreset {
  return COLOR_PALETTES.find((p) => p.id === id) ?? COLOR_PALETTES[0];
}
