import {
  FontFamilyId,
  TextAlignment,
  getFontCssFamily,
  getFontWeightValue,
  FontWeightOption,
} from '../data/design';
import {
  ElementTextLayout,
  TextElementKey,
  applyWrapModeToText,
  getTextElementMeta,
} from '../data/textLayout';

const FONT_WIDTH_FACTORS: Record<FontFamilyId, number> = {
  cormorant: 0.45,
  playfair: 0.51,
  lora: 0.52,
  baskerville: 0.55,
  jakarta: 0.54,
  'dm-sans': 0.52,
};

export interface ResolvedTextStyle {
  text: string;
  fontSize: number;
  lineHeight: number;
  letterSpacing: number;
  fontFamily: string;
  fontFamilyId: FontFamilyId;
  fontWeight: number;
  textAlign: TextAlignment;
  whiteSpace: 'nowrap' | 'pre-line' | 'normal';
  containerWidthPct: number;
  minFontSize: number;
  isSingleLine: boolean;
}

export interface ResolveTextInput {
  elementKey: TextElementKey;
  rawText: string;
  layout: ElementTextLayout;
  defaultFontSize: number;
  defaultLineHeight: number;
  defaultLetterSpacing: number;
  defaultFontFamilyId: FontFamilyId;
  defaultFontWeight: FontWeightOption;
  defaultAlign: TextAlignment;
  /** Maximum available horizontal width in logical px for this template slot */
  maxSlotWidth: number;
  /** If true (e.g. kicker/footer uppercase labels), widen width estimate slightly */
  uppercase?: boolean;
}

/**
 * Computes safe deterministic typography props for any card text element.
 * In Single Line mode, guarantees no line break is inserted and proactively
 * scales fontSize downward only if the text would exceed the card's width.
 */
export function resolveTextStyle(input: ResolveTextInput): ResolvedTextStyle {
  const meta = getTextElementMeta(input.elementKey);
  const { layout } = input;
  const text = applyWrapModeToText(input.rawText, layout.wrapMode);

  const fontFamilyId = layout.fontFamilyOverride ?? input.defaultFontFamilyId;
  const fontFamily = getFontCssFamily(fontFamilyId);
  const fontWeight = getFontWeightValue(input.defaultFontWeight);
  const textAlign = layout.textAlignOverride ?? input.defaultAlign;
  const letterSpacing =
    layout.letterSpacingOverride ?? input.defaultLetterSpacing;
  const lineHeight = layout.lineHeightOverride ?? input.defaultLineHeight;

  let fontSize = layout.fontSizeOverride ?? input.defaultFontSize;

  // For Single Line mode, expand up to 100% of safe width if needed before shrinking
  const effectiveWidthPct =
    layout.wrapMode === 'single'
      ? Math.max(layout.containerWidthPct, 96)
      : layout.containerWidthPct;
  const targetWidth = Math.max(
    80,
    input.maxSlotWidth * (effectiveWidthPct / 100),
  );

  if (layout.wrapMode === 'single' && text.length > 0) {
    const upperBoost = input.uppercase ? 1.18 : 1.0;
    const weightBoost = fontWeight >= 700 ? 1.08 : fontWeight >= 500 ? 1.02 : 1.0;
    const charRatio =
      FONT_WIDTH_FACTORS[fontFamilyId] * upperBoost * weightBoost +
      Math.max(0, letterSpacing);
    const estimatedWidth = text.length * fontSize * charRatio;
    if (estimatedWidth > targetWidth) {
      const scaled = Math.floor((fontSize * targetWidth) / estimatedWidth * 0.96);
      fontSize = Math.max(meta.singleLineMinSize, scaled);
    }
  }

  const whiteSpace: ResolvedTextStyle['whiteSpace'] =
    layout.wrapMode === 'single'
      ? 'nowrap'
      : layout.wrapMode === 'multi'
        ? 'pre-line'
        : 'normal';

  return {
    text,
    fontSize,
    lineHeight,
    letterSpacing,
    fontFamily,
    fontFamilyId,
    fontWeight,
    textAlign,
    whiteSpace,
    containerWidthPct: layout.wrapMode === 'single' ? 100 : layout.containerWidthPct,
    minFontSize: meta.singleLineMinSize,
    isSingleLine: layout.wrapMode === 'single',
  };
}
