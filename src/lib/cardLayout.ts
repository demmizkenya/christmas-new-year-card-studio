import {
  FontFamilyId,
  TypographySettings,
  getFontWeightValue,
} from '../data/design';
import { TemplateId } from '../data/greetings';

export interface TemplateMetrics {
  /** Usable inner text width in logical px (on a 600x750 card) */
  contentWidth: number;
  /** Usable inner vertical height available for header + body + footer in px */
  contentHeight: number;
  /** Fixed structural vertical chrome (top bars, rules, padding gaps between zones) */
  reservedGap: number;
  /** Footer layout variant for calculating footer row height */
  footerVariant: 'stacked' | 'split' | 'compact';
  /** Maximum recommended headline px before scaling down */
  maxHeadlinePx: number;
  /** Whether a kicker line sits above the headline */
  hasKicker: boolean;
  /** Whether a year line sits separately under the headline */
  hasYearSubline: boolean;
  /** Whether recipient + date appear inside the footer */
  footerHasMeta: boolean;
}

export const TEMPLATE_METRICS: Record<TemplateId, TemplateMetrics> = {
  broadsheet: {
    contentWidth: 440,
    contentHeight: 586,
    reservedGap: 92,
    footerVariant: 'stacked',
    maxHeadlinePx: 64,
    hasKicker: true,
    hasYearSubline: true,
    footerHasMeta: true,
  },
  midnight: {
    contentWidth: 492,
    contentHeight: 516,
    reservedGap: 78,
    footerVariant: 'split',
    maxHeadlinePx: 64,
    hasKicker: true,
    hasYearSubline: false,
    footerHasMeta: true,
  },
  split: {
    contentWidth: 332,
    contentHeight: 648,
    reservedGap: 88,
    footerVariant: 'compact',
    maxHeadlinePx: 54,
    hasKicker: true,
    hasYearSubline: false,
    footerHasMeta: false,
  },
  diplomatic: {
    contentWidth: 492,
    contentHeight: 416,
    reservedGap: 68,
    footerVariant: 'split',
    maxHeadlinePx: 56,
    hasKicker: false, // Headline sits in dedicated header band
    hasYearSubline: false,
    footerHasMeta: true,
  },
  monograph: {
    contentWidth: 472,
    contentHeight: 570,
    reservedGap: 88,
    footerVariant: 'split',
    maxHeadlinePx: 60,
    hasKicker: true,
    hasYearSubline: false,
    footerHasMeta: true,
  },
  marque: {
    contentWidth: 484,
    contentHeight: 620,
    reservedGap: 112,
    footerVariant: 'stacked',
    maxHeadlinePx: 64,
    hasKicker: true,
    hasYearSubline: false,
    footerHasMeta: true,
  },
  parlor: {
    contentWidth: 444,
    contentHeight: 544,
    reservedGap: 92,
    footerVariant: 'stacked',
    maxHeadlinePx: 54,
    hasKicker: false,
    hasYearSubline: false,
    footerHasMeta: true,
  },
  bauhaus: {
    contentWidth: 332,
    contentHeight: 432,
    reservedGap: 58,
    footerVariant: 'compact',
    maxHeadlinePx: 50,
    hasKicker: false,
    hasYearSubline: false,
    footerHasMeta: false,
  },
  atelier: {
    contentWidth: 396,
    contentHeight: 540,
    reservedGap: 82,
    footerVariant: 'stacked',
    maxHeadlinePx: 54,
    hasKicker: true,
    hasYearSubline: false,
    footerHasMeta: true,
  },
  solstice: {
    contentWidth: 492,
    contentHeight: 636,
    reservedGap: 90,
    footerVariant: 'stacked',
    maxHeadlinePx: 62,
    hasKicker: true,
    hasYearSubline: false,
    footerHasMeta: true,
  },
  candlelight: {
    contentWidth: 488,
    contentHeight: 636,
    reservedGap: 86,
    footerVariant: 'stacked',
    maxHeadlinePx: 60,
    hasKicker: true,
    hasYearSubline: false,
    footerHasMeta: true,
  },
  nocturne: {
    contentWidth: 492,
    contentHeight: 632,
    reservedGap: 84,
    footerVariant: 'split',
    maxHeadlinePx: 60,
    hasKicker: true,
    hasYearSubline: false,
    footerHasMeta: true,
  },
  goldfoil: {
    contentWidth: 448,
    contentHeight: 506,
    reservedGap: 84,
    footerVariant: 'stacked',
    maxHeadlinePx: 58,
    hasKicker: true,
    hasYearSubline: false,
    footerHasMeta: true,
  },
  cantilever: {
    contentWidth: 448,
    contentHeight: 496,
    reservedGap: 78,
    footerVariant: 'stacked',
    maxHeadlinePx: 52,
    hasKicker: false,
    hasYearSubline: false,
    footerHasMeta: true,
  },
  heirloom: {
    contentWidth: 484,
    contentHeight: 556,
    reservedGap: 102,
    footerVariant: 'stacked',
    maxHeadlinePx: 58,
    hasKicker: true,
    hasYearSubline: false,
    footerHasMeta: true,
  },
  colonnade: {
    contentWidth: 312,
    contentHeight: 452,
    reservedGap: 56,
    footerVariant: 'compact',
    maxHeadlinePx: 56,
    hasKicker: false,
    hasYearSubline: false,
    footerHasMeta: false,
  },
};

/** Average glyph width ratio relative to font size for each supported typeface */
const FONT_WIDTH_FACTORS: Record<FontFamilyId, number> = {
  cormorant: 0.45,
  playfair: 0.51,
  lora: 0.52,
  baskerville: 0.55,
  jakarta: 0.54,
  'dm-sans': 0.52,
};

function estimateWrappedLines(
  text: string,
  maxWidth: number,
  fontSize: number,
  charFactor: number,
  letterSpacingEm: number,
): number {
  const safeText = text.trim();
  if (!safeText) return 0;

  const avgCharWidth = Math.max(4, fontSize * (charFactor + Math.max(0, letterSpacingEm)));
  const maxCharsPerLine = Math.max(6, Math.floor(maxWidth / avgCharWidth));

  const paragraphs = safeText.split(/\r?\n/);
  let totalLines = 0;

  for (const para of paragraphs) {
    const trimmed = para.trim();
    if (!trimmed) {
      totalLines += 0.65; // Blank paragraph spacing
      continue;
    }
    const words = trimmed.split(/\s+/);
    let currentLen = 0;
    let lines = 1;

    for (const word of words) {
      const wordLen = word.length;
      if (currentLen === 0) {
        if (wordLen > maxCharsPerLine) {
          lines += Math.floor((wordLen - 1) / maxCharsPerLine);
          currentLen = wordLen % maxCharsPerLine || maxCharsPerLine;
        } else {
          currentLen = wordLen;
        }
      } else if (currentLen + 1 + wordLen <= maxCharsPerLine) {
        currentLen += 1 + wordLen;
      } else {
        lines += 1;
        if (wordLen > maxCharsPerLine) {
          lines += Math.floor((wordLen - 1) / maxCharsPerLine);
          currentLen = wordLen % maxCharsPerLine || maxCharsPerLine;
        } else {
          currentLen = wordLen;
        }
      }
    }

    totalLines += lines;
  }

  return Math.max(1, Math.ceil(totalLines));
}

export interface FittedTypography {
  headlineSize: number;
  headlineLineHeight: number;
  recipientSize: number;
  recipientLineHeight: number;
  bodySize: number;
  bodyLineHeight: number;
  closingSize: number;
  senderSize: number;
  senderLineHeight: number;
  metaSize: number;
  metaLineHeight: number;
  letterSpacing: number;
  sectionGap: number;
  wasAdjusted: boolean;
}

export interface FitInput {
  templateId: TemplateId;
  typography: TypographySettings;
  headline: string;
  salutation: string;
  body: string;
  closing: string;
  sender: string;
  metaText: string;
}

/**
 * Deterministically scales font sizes and vertical gaps downward ONLY when
 * the combination of user typography, font family, and text length would
 * otherwise exceed a template's layout box and cause overlap or clipping.
 */
export function computeFittedTypography(input: FitInput): FittedTypography {
  const m = TEMPLATE_METRICS[input.templateId];
  const t = input.typography;
  const weightVal = getFontWeightValue(t.fontWeight);
  const weightFactor = weightVal >= 700 ? 1.07 : weightVal >= 500 ? 1.02 : 1.0;
  const charFactor = FONT_WIDTH_FACTORS[t.fontFamily] * weightFactor;

  const baseHeadline = Math.min(t.headlineSize, m.maxHeadlinePx);
  const baseRecipient = t.recipientSize;
  const baseBody = t.bodySize;
  const baseFooterMeta = Math.min(t.footerSize, 15);
  const baseClosing = Math.max(15, Math.min(22, t.footerSize + 4));
  const baseSender = Math.max(18, Math.min(28, Math.round(t.footerSize * 1.48)));

  const estimateHeight = (scale: number) => {
    const hSize = Math.max(24, Math.round(baseHeadline * scale));
    const rSize = Math.max(15, Math.round(baseRecipient * scale));
    const bSize = Math.max(12, Math.round(baseBody * scale));
    const cSize = Math.max(13, Math.round(baseClosing * scale));
    const sSize = Math.max(cSize + 3, Math.round(baseSender * scale));
    const fSize = Math.max(9, Math.min(cSize - 2, Math.round(baseFooterMeta * scale)));
    const ls = Math.min(t.letterSpacing, scale < 0.85 ? t.letterSpacing * 0.65 : t.letterSpacing);

    const hLines = estimateWrappedLines(input.headline, m.contentWidth, hSize, charFactor * 1.02, ls);
    const rLines = estimateWrappedLines(input.salutation, m.contentWidth, rSize, charFactor, ls * 0.5);
    const bLines = estimateWrappedLines(input.body, m.contentWidth, bSize, charFactor * 0.96, ls * 0.35);

    const footerTextWidth =
      m.footerVariant === 'split'
        ? Math.max(140, Math.round(m.contentWidth * 0.62))
        : m.contentWidth;
    const sLines = input.sender
      ? estimateWrappedLines(input.sender, footerTextWidth, sSize, charFactor * 1.02, 0)
      : 0;
    const cLines = estimateWrappedLines(input.closing, footerTextWidth, cSize, charFactor, 0);

    const headlineH =
      input.templateId === 'diplomatic' || input.templateId === 'bauhaus' || input.templateId === 'colonnade'
        ? 0 // Headline lives in its own dedicated header zone above
        : (m.hasKicker ? 24 : 0) + hLines * hSize * 1.18 + (m.hasYearSubline ? 34 : 0);

    const bodyH = rLines * rSize * 1.32 + 14 + bLines * bSize * 1.56;

    const metaLines =
      m.footerHasMeta
        ? estimateWrappedLines(
            input.metaText,
            m.footerVariant === 'split' ? Math.max(110, m.contentWidth * 0.34) : m.contentWidth,
            fSize,
            0.58,
            0.16,
          )
        : 0;

    const leftFooterH = cLines * cSize * 1.35 + (sLines > 0 ? 6 + sLines * sSize * 1.28 : 0);
    const rightMetaH = metaLines * fSize * 1.45;
    const footerH =
      m.footerVariant === 'split'
        ? Math.max(leftFooterH, rightMetaH) + 22
        : leftFooterH + (metaLines > 0 ? 14 + rightMetaH : 0) + 22;

    const gap = Math.max(14, Math.round(24 * scale));
    const total = headlineH + bodyH + footerH + m.reservedGap + gap * 2;
    return { total, hSize, rSize, bSize, cSize, sSize, fSize, ls, gap };
  };

  let scale = 1.0;
  let result = estimateHeight(scale);

  // Step down smoothly only when content exceeds the available vertical box
  while (result.total > m.contentHeight && scale > 0.62) {
    scale = Number((scale - 0.04).toFixed(2));
    result = estimateHeight(scale);
  }

  return {
    headlineSize: result.hSize,
    headlineLineHeight: 1.14,
    recipientSize: result.rSize,
    recipientLineHeight: 1.3,
    bodySize: result.bSize,
    bodyLineHeight: scale < 0.8 ? 1.48 : 1.58,
    closingSize: result.cSize,
    senderSize: result.sSize,
    senderLineHeight: 1.26,
    metaSize: result.fSize,
    metaLineHeight: 1.42,
    letterSpacing: result.ls,
    sectionGap: result.gap,
    wasAdjusted: scale < 1.0,
  };
}
