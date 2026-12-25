import { forwardRef, type CSSProperties } from 'react';
import {
  TEMPLATE_PHOTOS,
  getFontCssFamily,
  getFontWeightValue,
} from '../data/design';
import {
  CardConfig,
  getActiveGreeting,
  getCategoryLabel,
  getRecipientSalutation,
  getSeasonYear,
} from '../data/greetings';

interface GreetingCardProps {
  config: CardConfig;
}

function getLuminance(hex: string): number {
  const clean = hex.replace('#', '');
  const expanded =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.padEnd(6, '0').slice(0, 6);
  const r = parseInt(expanded.slice(0, 2), 16) / 255;
  const g = parseInt(expanded.slice(2, 4), 16) / 255;
  const b = parseInt(expanded.slice(4, 6), 16) / 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function getReadableText(bgHex: string): string {
  return getLuminance(bgHex) > 0.55 ? '#0E1D34' : '#FAF6EE';
}

function alignToFlex(align: 'left' | 'center' | 'right'): string {
  if (align === 'left') return 'items-start text-left';
  if (align === 'right') return 'items-end text-right';
  return 'items-center text-center';
}

function alignToJustify(align: 'left' | 'center' | 'right'): string {
  if (align === 'left') return 'justify-start';
  if (align === 'right') return 'justify-end';
  return 'justify-center';
}

export const GreetingCard = forwardRef<HTMLDivElement, GreetingCardProps>(
  function GreetingCard({ config }, ref) {
    const greeting = getActiveGreeting(config);
    const salutation = getRecipientSalutation(
      config.recipientName,
      config.category,
    );
    const year = getSeasonYear(config.occasion);
    const categoryLabel = getCategoryLabel(config.category);
    const seasonMonth = config.occasion === 'christmas' ? 'December' : 'January';
    const seasonWord =
      config.occasion === 'christmas' ? 'Christmas' : 'New Year';
    const sender = config.senderName.trim();

    const { bg, primary, secondary, accent } = config.colors;
    const t = config.typography;
    const fontFamily = getFontCssFamily(t.fontFamily);
    const fontWeight = getFontWeightValue(t.fontWeight);
    const alignClass = alignToFlex(t.textAlign);
    const justifyClass = alignToJustify(t.textAlign);

    const isBgLight = getLuminance(bg) > 0.55;
    const darkSurface = isBgLight ? primary : bg;
    const darkSurfaceInk = getReadableText(darkSurface);
    const lightSheet = isBgLight ? bg : '#FAF6EE';
    const lightSheetInk = '#0E1D34';
    const lightSheetMuted = '#324156';
    const ruleOnDark = 'rgba(255,255,255,0.22)';
    const ruleOnLight = 'rgba(14,29,52,0.16)';
    const cardRule = isBgLight ? ruleOnLight : ruleOnDark;

    const headlineStyle: CSSProperties = {
      fontFamily,
      fontWeight,
      fontSize: `${t.headlineSize}px`,
      letterSpacing: `${t.letterSpacing}em`,
      lineHeight: 1.05,
    };

    const recipientStyle: CSSProperties = {
      fontFamily,
      fontWeight: Math.max(400, fontWeight - 100),
      fontSize: `${t.recipientSize}px`,
      letterSpacing: `${Math.min(t.letterSpacing, 0.06)}em`,
      lineHeight: 1.25,
    };

    const bodyStyle: CSSProperties = {
      fontFamily,
      fontSize: `${t.bodySize}px`,
      letterSpacing: `${t.letterSpacing * 0.5}em`,
      lineHeight: 1.66,
    };

    const footerStyle: CSSProperties = {
      fontSize: `${t.footerSize}px`,
      letterSpacing: '0.18em',
      lineHeight: 1.35,
    };

    const footerSenderStyle: CSSProperties = {
      fontFamily,
      fontWeight: Math.min(700, Math.max(500, fontWeight)),
      fontSize: `${Math.round(t.footerSize * 1.9)}px`,
      lineHeight: 1.2,
    };

    const kickerStyle: CSSProperties = {
      fontSize: '10.5px',
      letterSpacing: '0.25em',
      fontWeight: 600,
    };

    // 1. Classic Broadsheet (Preserved Original)
    if (config.templateId === 'broadsheet') {
      return (
        <div
          ref={ref}
          className="flex h-[750px] w-[600px] flex-col overflow-hidden p-[34px] select-none"
          style={{ backgroundColor: bg, color: primary }}
        >
          <div
            className={`flex h-full w-full flex-col justify-between px-[44px] py-[46px] ${alignClass}`}
            style={{ border: `1px solid ${primary}` }}
          >
            <div className={`flex w-full flex-col ${alignClass}`}>
              <p className="uppercase" style={{ ...kickerStyle, color: accent }}>
                {greeting.kicker}
              </p>
              <div
                className="mt-[22px] h-[1px] w-[52px]"
                style={{ backgroundColor: accent }}
              />
              <h2
                className="mt-[26px] max-w-full break-words"
                style={{ ...headlineStyle, color: primary }}
              >
                {greeting.headline}
              </h2>
              <p
                className="mt-[14px] italic tabular-nums"
                style={{ fontFamily, fontSize: '21px', color: accent }}
              >
                {year}
              </p>
            </div>

            <div className={`my-auto flex w-full max-w-[430px] flex-col py-[20px] ${alignClass}`}>
              <p
                className="max-w-full break-words italic"
                style={{ ...recipientStyle, color: primary }}
              >
                {salutation}
              </p>
              <p
                className="mt-[18px] max-w-full break-words"
                style={{ ...bodyStyle, color: secondary }}
              >
                {greeting.body}
              </p>
            </div>

            <div className={`flex w-full flex-col ${alignClass}`}>
              <div
                className="mb-[22px] h-[1px] w-[200px]"
                style={{ backgroundColor: cardRule }}
              />
              <p
                className="italic"
                style={{ fontFamily, fontSize: `${Math.max(15, t.footerSize + 6)}px`, color: secondary }}
              >
                {greeting.closing}
              </p>
              {sender && (
                <p
                  className="mt-[6px] max-w-full break-words"
                  style={{ ...footerSenderStyle, color: primary }}
                >
                  {sender}
                </p>
              )}
              <p
                className="mt-[20px] uppercase tabular-nums"
                style={{ ...footerStyle, color: accent }}
              >
                {seasonMonth} {year} · For {categoryLabel}
              </p>
            </div>
          </div>
        </div>
      );
    }

    // 2. Midnight Folio (Preserved Original)
    if (config.templateId === 'midnight') {
      return (
        <div
          ref={ref}
          className="flex h-[750px] w-[600px] flex-col justify-between overflow-hidden px-[52px] py-[48px] select-none"
          style={{ backgroundColor: bg, color: primary }}
        >
          <div className="flex flex-col">
            <div className="flex items-start justify-between gap-6">
              <span
                className="font-serif text-[78px] font-normal leading-[0.86] tracking-[-0.03em] tabular-nums"
                style={{ color: accent }}
              >
                {year}
              </span>
              <div className="pt-[6px] text-right">
                <p className="uppercase" style={{ ...kickerStyle, color: accent }}>
                  {seasonWord}
                </p>
                <p
                  className="mt-[6px] uppercase"
                  style={{ fontSize: '10px', letterSpacing: '0.2em', color: secondary }}
                >
                  For {categoryLabel}
                </p>
              </div>
            </div>
            <div className="mt-[30px] h-[1px] w-full" style={{ backgroundColor: accent }} />
          </div>

          <div className={`my-auto flex w-full flex-col py-[24px] ${alignClass}`}>
            <p className="uppercase" style={{ ...kickerStyle, color: accent }}>
              {greeting.kicker}
            </p>
            <h2
              className="mt-[14px] max-w-full break-words"
              style={{ ...headlineStyle, color: primary }}
            >
              {greeting.headline}
            </h2>
            <div
              className="mt-[24px] h-[1px] w-[64px]"
              style={{ backgroundColor: accent }}
            />
            <p
              className="mt-[24px] max-w-full break-words italic"
              style={{ ...recipientStyle, color: accent }}
            >
              {salutation}
            </p>
            <p
              className="mt-[16px] max-w-[475px] break-words"
              style={{ ...bodyStyle, color: secondary }}
            >
              {greeting.body}
            </p>
          </div>

          <div className="flex flex-col">
            <div className="mb-[20px] h-[1px] w-full" style={{ backgroundColor: cardRule }} />
            <div className="flex items-end justify-between gap-4">
              <div className="min-w-0">
                <p
                  className="italic"
                  style={{ fontFamily, fontSize: `${Math.max(15, t.footerSize + 5)}px`, color: accent }}
                >
                  {greeting.closing}
                </p>
                {sender && (
                  <p
                    className="mt-[4px] break-words"
                    style={{ ...footerSenderStyle, color: primary }}
                  >
                    {sender}
                  </p>
                )}
              </div>
              <p
                className="shrink-0 uppercase tabular-nums"
                style={{ ...footerStyle, color: secondary }}
              >
                {seasonMonth} {year}
              </p>
            </div>
          </div>
        </div>
      );
    }

    // 3. Gallery Split (Preserved Original)
    if (config.templateId === 'split') {
      return (
        <div
          ref={ref}
          className="flex h-[750px] w-[600px] flex-row overflow-hidden select-none"
          style={{ backgroundColor: lightSheet, color: lightSheetInk }}
        >
          <div
            className="flex h-full w-[190px] shrink-0 flex-col justify-between px-[28px] py-[46px]"
            style={{ backgroundColor: darkSurface, color: darkSurfaceInk }}
          >
            <div>
              <p
                className="font-serif text-[46px] font-normal leading-none tracking-[-0.02em] tabular-nums"
                style={{ color: accent }}
              >
                {year}
              </p>
              <div className="mt-[18px] h-[1px] w-[36px]" style={{ backgroundColor: accent }} />
              <p
                className="mt-[14px] uppercase"
                style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.22em', color: darkSurfaceInk }}
              >
                {seasonWord}
              </p>
            </div>
            <div>
              <p
                className="uppercase"
                style={{ fontSize: '9.5px', letterSpacing: '0.22em', color: accent }}
              >
                Prepared For
              </p>
              <p className="mt-[6px] font-serif text-[20px] font-medium leading-snug">
                {categoryLabel}
              </p>
              <div
                className="mt-[20px] h-[1px] w-full"
                style={{ backgroundColor: 'rgba(255,255,255,0.22)' }}
              />
              <p
                className="mt-[14px] uppercase"
                style={{ fontSize: '9.5px', letterSpacing: '0.18em', opacity: 0.78 }}
              >
                {seasonMonth} Edition
              </p>
            </div>
          </div>

          <div className="h-full w-[3px] shrink-0" style={{ backgroundColor: accent }} />

          <div className={`flex h-full min-w-0 flex-1 flex-col justify-between px-[38px] py-[46px] ${alignClass}`}>
            <div className={`flex w-full flex-col ${alignClass}`}>
              <p className="uppercase" style={{ ...kickerStyle, color: accent }}>
                {greeting.kicker}
              </p>
              <h2
                className="mt-[14px] max-w-full break-words"
                style={{ ...headlineStyle, fontSize: `${Math.min(t.headlineSize, 56)}px`, color: lightSheetInk }}
              >
                {greeting.headline}
              </h2>
              <div className="mt-[22px] h-[1px] w-full" style={{ backgroundColor: ruleOnLight }} />
            </div>

            <div className={`my-auto flex w-full flex-col py-[20px] ${alignClass}`}>
              <p
                className="max-w-full break-words italic"
                style={{ ...recipientStyle, color: lightSheetInk }}
              >
                {salutation}
              </p>
              <p
                className="mt-[18px] max-w-full break-words"
                style={{ ...bodyStyle, color: lightSheetMuted }}
              >
                {greeting.body}
              </p>
            </div>

            <div className={`flex w-full flex-col ${alignClass}`}>
              <div className="mb-[18px] h-[1px] w-[48px]" style={{ backgroundColor: accent }} />
              <p
                className="italic"
                style={{ fontFamily, fontSize: `${Math.max(14, t.footerSize + 5)}px`, color: lightSheetMuted }}
              >
                {greeting.closing}
              </p>
              {sender && (
                <p
                  className="mt-[4px] max-w-full break-words"
                  style={{ ...footerSenderStyle, color: lightSheetInk }}
                >
                  {sender}
                </p>
              )}
            </div>
          </div>
        </div>
      );
    }

    // 4. Diplomatic Letter (Preserved Original)
    if (config.templateId === 'diplomatic') {
      return (
        <div
          ref={ref}
          className="flex h-[750px] w-[600px] flex-col overflow-hidden select-none"
          style={{ backgroundColor: lightSheet, color: lightSheetInk }}
        >
          <div
            className={`flex h-[222px] w-full shrink-0 flex-col justify-center px-[48px] ${alignClass}`}
            style={{ backgroundColor: darkSurface, color: darkSurfaceInk }}
          >
            <p className="uppercase" style={{ ...kickerStyle, color: accent }}>
              {greeting.kicker}
            </p>
            <h2
              className="mt-[12px] max-w-full break-words"
              style={{ ...headlineStyle, fontSize: `${Math.min(t.headlineSize, 58)}px`, color: darkSurfaceInk }}
            >
              {greeting.headline}
            </h2>
            <p
              className="mt-[12px] uppercase tabular-nums"
              style={{ fontSize: '10.5px', letterSpacing: '0.24em', opacity: 0.8 }}
            >
              {seasonWord} · {year}
            </p>
          </div>

          <div className="h-[4px] w-full shrink-0" style={{ backgroundColor: accent }} />

          <div className="flex flex-1 flex-col justify-between px-[54px] py-[42px]">
            <div
              className="flex items-center justify-between pb-[16px]"
              style={{ borderBottom: `1px solid ${ruleOnLight}` }}
            >
              <span
                className="uppercase"
                style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.22em', color: lightSheetMuted }}
              >
                Personal Correspondence
              </span>
              <span
                className="uppercase tabular-nums"
                style={{ fontSize: '10px', fontWeight: 500, letterSpacing: '0.2em', color: accent }}
              >
                {seasonMonth} {year}
              </span>
            </div>

            <div className={`my-auto flex w-full flex-col py-[24px] ${alignClass}`}>
              <p
                className="max-w-full break-words italic"
                style={{ ...recipientStyle, color: lightSheetInk }}
              >
                {salutation}
              </p>
              <p
                className="mt-[20px] max-w-[475px] break-words"
                style={{ ...bodyStyle, color: lightSheetMuted }}
              >
                {greeting.body}
              </p>
            </div>

            <div
              className="flex items-end justify-between gap-6 pt-[20px]"
              style={{ borderTop: `1px solid ${ruleOnLight}` }}
            >
              <div className="min-w-0">
                <p
                  className="italic"
                  style={{ fontFamily, fontSize: `${Math.max(15, t.footerSize + 5)}px`, color: lightSheetMuted }}
                >
                  {greeting.closing}
                </p>
                {sender && (
                  <p
                    className="mt-[4px] break-words"
                    style={{ ...footerSenderStyle, color: lightSheetInk }}
                  >
                    {sender}
                  </p>
                )}
              </div>
              <p
                className="shrink-0 text-right uppercase"
                style={{ ...footerStyle, color: accent }}
              >
                For {categoryLabel}
              </p>
            </div>
          </div>
        </div>
      );
    }

    // 5. Monograph — Minimalist Editorial Layout
    if (config.templateId === 'monograph') {
      return (
        <div
          ref={ref}
          className="flex h-[750px] w-[600px] flex-col justify-between overflow-hidden px-[64px] py-[62px] select-none"
          style={{ backgroundColor: bg, color: primary }}
        >
          <div className="flex items-center justify-between">
            <span
              className="uppercase"
              style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.24em', color: accent }}
            >
              {seasonWord} Edition
            </span>
            <span
              className="uppercase tabular-nums"
              style={{ fontSize: '10px', fontWeight: 500, letterSpacing: '0.22em', color: secondary }}
            >
              No. {year}
            </span>
          </div>

          <div className={`my-auto flex w-full flex-col py-[36px] ${alignClass}`}>
            <p
              className="font-serif text-[13px] italic"
              style={{ color: accent }}
            >
              {greeting.kicker}
            </p>
            <h2
              className="mt-[18px] max-w-full break-words pb-[22px]"
              style={{
                ...headlineStyle,
                color: primary,
                borderBottom: `1px solid ${cardRule}`,
              }}
            >
              {greeting.headline}
            </h2>
            <p
              className="mt-[34px] max-w-full break-words italic"
              style={{ ...recipientStyle, color: primary }}
            >
              {salutation}
            </p>
            <p
              className="mt-[18px] max-w-[440px] break-words"
              style={{ ...bodyStyle, color: secondary }}
            >
              {greeting.body}
            </p>
          </div>

          <div className="flex items-end justify-between gap-4 pt-[18px]" style={{ borderTop: `1px solid ${accent}` }}>
            <div className="min-w-0">
              <p className="italic" style={{ fontFamily, fontSize: `${Math.max(14, t.footerSize + 5)}px`, color: secondary }}>
                {greeting.closing}
              </p>
              {sender && (
                <p className="mt-[4px] break-words" style={{ ...footerSenderStyle, color: primary }}>
                  {sender}
                </p>
              )}
            </div>
            <p className="shrink-0 uppercase" style={{ ...footerStyle, color: accent }}>
              For {categoryLabel}
            </p>
          </div>
        </div>
      );
    }

    // 6. Grand Marque — Luxury Typographic Composition
    if (config.templateId === 'marque') {
      return (
        <div
          ref={ref}
          className="flex h-[750px] w-[600px] flex-col justify-between overflow-hidden px-[48px] py-[50px] select-none"
          style={{ backgroundColor: bg, color: primary }}
        >
          <div
            className="flex flex-col py-[36px]"
            style={{
              borderTop: `2px solid ${accent}`,
              borderBottom: `2px solid ${accent}`,
            }}
          >
            <div className={`flex w-full flex-col ${alignClass}`}>
              <p className="uppercase" style={{ ...kickerStyle, color: accent }}>
                {greeting.kicker} · {year}
              </p>
              <h2
                className="mt-[16px] max-w-full break-words"
                style={{ ...headlineStyle, color: primary }}
              >
                {greeting.headline}
              </h2>
            </div>
          </div>

          <div className="mx-auto my-[20px] h-[44px] w-[1px]" style={{ backgroundColor: accent }} />

          <div className={`flex w-full flex-col ${alignClass}`}>
            <p
              className="max-w-full break-words italic"
              style={{ ...recipientStyle, color: accent }}
            >
              {salutation}
            </p>
            <p
              className="mt-[16px] max-w-[430px] break-words"
              style={{ ...bodyStyle, color: secondary }}
            >
              {greeting.body}
            </p>
          </div>

          <div className="mt-auto flex flex-col pt-[30px]">
            <div className="mb-[20px] h-[1px] w-full" style={{ backgroundColor: cardRule }} />
            <div className={`flex w-full flex-col ${alignClass}`}>
              <p className="italic" style={{ fontFamily, fontSize: `${Math.max(14, t.footerSize + 4)}px`, color: secondary }}>
                {greeting.closing}
              </p>
              {sender && (
                <p className="mt-[4px] break-words" style={{ ...footerSenderStyle, color: primary }}>
                  {sender}
                </p>
              )}
              <p className="mt-[16px] uppercase tabular-nums" style={{ ...footerStyle, color: accent }}>
                {seasonMonth} {year} · {categoryLabel}
              </p>
            </div>
          </div>
        </div>
      );
    }

    // 7. Classic Parlor — Classic Christmas Card Design
    if (config.templateId === 'parlor') {
      return (
        <div
          ref={ref}
          className="flex h-[750px] w-[600px] flex-col overflow-hidden p-[24px] select-none"
          style={{ backgroundColor: bg, color: primary }}
        >
          <div
            className="flex h-full w-full flex-col p-[10px]"
            style={{ border: `1px solid ${accent}` }}
          >
            <div
              className={`flex h-full w-full flex-col justify-between px-[42px] py-[44px] ${alignClass}`}
              style={{ border: `2px solid ${accent}` }}
            >
              <div
                className="w-full py-[10px] text-center uppercase"
                style={{
                  ...kickerStyle,
                  backgroundColor: accent,
                  color: getReadableText(accent),
                }}
              >
                {seasonWord} · {year}
              </div>

              <div className={`my-auto flex w-full flex-col py-[24px] ${alignClass}`}>
                <h2
                  className="max-w-full break-words"
                  style={{ ...headlineStyle, color: primary }}
                >
                  {greeting.headline}
                </h2>
                <div
                  className="mt-[22px] h-[1px] w-[80px]"
                  style={{ backgroundColor: accent }}
                />
                <p
                  className="mt-[26px] max-w-full break-words italic"
                  style={{ ...recipientStyle, color: accent }}
                >
                  {salutation}
                </p>
                <p
                  className="mt-[18px] max-w-[410px] break-words"
                  style={{ ...bodyStyle, color: secondary }}
                >
                  {greeting.body}
                </p>
              </div>

              <div className={`flex w-full flex-col ${alignClass}`}>
                <div className="mb-[18px] h-[1px] w-full" style={{ backgroundColor: cardRule }} />
                <p className="italic" style={{ fontFamily, fontSize: `${Math.max(14, t.footerSize + 4)}px`, color: secondary }}>
                  {greeting.closing}
                </p>
                {sender && (
                  <p className="mt-[4px] break-words" style={{ ...footerSenderStyle, color: primary }}>
                    {sender}
                  </p>
                )}
                <p className="mt-[14px] uppercase" style={{ ...footerStyle, color: accent }}>
                  For {categoryLabel}
                </p>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 8. Grid Quartet — Contemporary Geometric Swiss Layout
    if (config.templateId === 'bauhaus') {
      return (
        <div
          ref={ref}
          className="flex h-[750px] w-[600px] flex-col overflow-hidden select-none"
          style={{ backgroundColor: lightSheet, color: lightSheetInk }}
        >
          {/* Top Two-Quadrant Structural Row */}
          <div className="flex h-[240px] w-full shrink-0" style={{ borderBottom: `2px solid ${darkSurface}` }}>
            <div
              className="flex w-[196px] shrink-0 flex-col justify-between p-[30px]"
              style={{ backgroundColor: darkSurface, color: darkSurfaceInk }}
            >
              <span className="uppercase" style={{ ...kickerStyle, color: accent }}>
                {seasonWord}
              </span>
              <span className="font-serif text-[52px] leading-none tabular-nums" style={{ color: accent }}>
                {year}
              </span>
            </div>
            <div className={`flex flex-1 flex-col justify-end p-[34px] ${alignClass}`}>
              <p className="uppercase" style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.22em', color: accent }}>
                {greeting.kicker}
              </p>
              <h2
                className="mt-[10px] max-w-full break-words"
                style={{ ...headlineStyle, fontSize: `${Math.min(t.headlineSize, 52)}px`, color: lightSheetInk }}
              >
                {greeting.headline}
              </h2>
            </div>
          </div>

          {/* Lower Asymmetric Reading Bays */}
          <div className="flex flex-1 flex-row">
            <div
              className="flex w-[196px] shrink-0 flex-col justify-between p-[30px]"
              style={{ borderRight: `1px solid ${ruleOnLight}` }}
            >
              <div>
                <p className="uppercase" style={{ fontSize: '9.5px', fontWeight: 600, letterSpacing: '0.2em', color: accent }}>
                  Category
                </p>
                <p className="mt-[6px] text-[15px] font-semibold" style={{ color: lightSheetInk }}>
                  {categoryLabel}
                </p>
              </div>
              <div>
                <div className="mb-[14px] h-[3px] w-[32px]" style={{ backgroundColor: accent }} />
                <p className="uppercase tabular-nums" style={{ ...footerStyle, color: lightSheetMuted }}>
                  {seasonMonth}
                  <br />
                  {year}
                </p>
              </div>
            </div>

            <div className={`flex min-w-0 flex-1 flex-col justify-between p-[36px] ${alignClass}`}>
              <div className={`flex w-full flex-col ${alignClass}`}>
                <p className="max-w-full break-words" style={{ ...recipientStyle, color: lightSheetInk }}>
                  {salutation}
                </p>
                <p className="mt-[18px] max-w-full break-words" style={{ ...bodyStyle, color: lightSheetMuted }}>
                  {greeting.body}
                </p>
              </div>

              <div className={`flex w-full flex-col pt-[20px] ${alignClass}`} style={{ borderTop: `1px solid ${ruleOnLight}` }}>
                <p style={{ fontFamily, fontSize: `${Math.max(14, t.footerSize + 4)}px`, color: lightSheetMuted }}>
                  {greeting.closing}
                </p>
                {sender && (
                  <p className="mt-[4px] max-w-full break-words" style={{ ...footerSenderStyle, color: lightSheetInk }}>
                    {sender}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 9. Atelier Border — Elegant Wide-Matted Bordered Composition
    if (config.templateId === 'atelier') {
      return (
        <div
          ref={ref}
          className="flex h-[750px] w-[600px] items-center justify-center overflow-hidden p-[48px] select-none"
          style={{ backgroundColor: darkSurface }}
        >
          <div
            className="flex h-full w-full flex-col justify-between p-[14px]"
            style={{ backgroundColor: lightSheet, border: `2px solid ${accent}` }}
          >
            <div
              className={`flex h-full w-full flex-col justify-between px-[38px] py-[40px] ${alignClass}`}
              style={{ border: `1px solid ${ruleOnLight}` }}
            >
              <div className={`flex w-full flex-col ${alignClass}`}>
                <p className="uppercase" style={{ ...kickerStyle, color: accent }}>
                  {seasonWord} · {year}
                </p>
                <h2
                  className="mt-[20px] max-w-full break-words"
                  style={{ ...headlineStyle, color: lightSheetInk }}
                >
                  {greeting.headline}
                </h2>
              </div>

              <div className={`my-auto flex w-full flex-col py-[22px] ${alignClass}`}>
                <p className="max-w-full break-words italic" style={{ ...recipientStyle, color: lightSheetInk }}>
                  {salutation}
                </p>
                <p className="mt-[18px] max-w-full break-words" style={{ ...bodyStyle, color: lightSheetMuted }}>
                  {greeting.body}
                </p>
              </div>

              <div className={`flex w-full flex-col ${alignClass}`}>
                <div className="mb-[18px] h-[1px] w-[56px]" style={{ backgroundColor: accent }} />
                <p className="italic" style={{ fontFamily, fontSize: `${Math.max(14, t.footerSize + 4)}px`, color: lightSheetMuted }}>
                  {greeting.closing}
                </p>
                {sender && (
                  <p className="mt-[4px] max-w-full break-words" style={{ ...footerSenderStyle, color: lightSheetInk }}>
                    {sender}
                  </p>
                )}
                <p className="mt-[14px] uppercase" style={{ ...footerStyle, color: accent }}>
                  For {categoryLabel}
                </p>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 10. Winter Solstice — Full-Bleed Photographic Evergreen Layout
    if (config.templateId === 'solstice') {
      return (
        <div
          ref={ref}
          className="relative flex h-[750px] w-[600px] flex-col overflow-hidden bg-navy-950 select-none"
        >
          <img
            src={TEMPLATE_PHOTOS.solstice}
            alt="Evergreen branch still life"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(14,22,20,0.62) 0%, rgba(14,22,20,0.34) 55%, rgba(14,22,20,0.72) 100%)',
            }}
          />
          <div className={`relative z-10 flex h-full w-full flex-col justify-between px-[54px] py-[52px] ${alignClass}`}>
            <div className={`flex w-full flex-col ${alignClass}`}>
              <p className="uppercase" style={{ ...kickerStyle, color: '#E2C98E' }}>
                {greeting.kicker} · {year}
              </p>
              <h2
                className="mt-[18px] max-w-full break-words"
                style={{ ...headlineStyle, color: '#FAF7F0' }}
              >
                {greeting.headline}
              </h2>
              <div className="mt-[22px] h-[1px] w-[52px]" style={{ backgroundColor: '#E2C98E' }} />
              <p
                className="mt-[24px] max-w-full break-words italic"
                style={{ ...recipientStyle, color: '#FAF7F0' }}
              >
                {salutation}
              </p>
              <p
                className="mt-[14px] max-w-[430px] break-words"
                style={{ ...bodyStyle, color: '#EFECE3' }}
              >
                {greeting.body}
              </p>
            </div>

            <div className={`flex w-full flex-col ${alignClass}`}>
              <p className="italic" style={{ fontFamily, fontSize: `${Math.max(14, t.footerSize + 4)}px`, color: '#E2C98E' }}>
                {greeting.closing}
              </p>
              {sender && (
                <p className="mt-[4px] break-words" style={{ ...footerSenderStyle, color: '#FFFFFF' }}>
                  {sender}
                </p>
              )}
              <p className="mt-[12px] uppercase tabular-nums" style={{ ...footerStyle, color: '#E4DFD5' }}>
                {seasonMonth} {year} · For {categoryLabel}
              </p>
            </div>
          </div>
        </div>
      );
    }

    // 11. Hearth & Taper — Full-Bleed Photographic Beeswax Candles
    if (config.templateId === 'candlelight') {
      return (
        <div
          ref={ref}
          className="relative flex h-[750px] w-[600px] flex-col overflow-hidden bg-navy-950 select-none"
        >
          <img
            src={TEMPLATE_PHOTOS.candlelight}
            alt="Minimal ivory beeswax taper candles"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(12,20,28,0.68) 0%, rgba(12,20,28,0.28) 54%, rgba(12,20,28,0.78) 100%)',
            }}
          />
          <div className={`relative z-10 flex h-full w-full flex-col justify-between px-[56px] py-[50px] ${alignClass}`}>
            <div className={`flex w-full flex-col ${alignClass}`}>
              <p className="uppercase tabular-nums" style={{ ...kickerStyle, color: '#DEC38C' }}>
                {seasonWord} · {year}
              </p>
              <h2
                className="mt-[14px] max-w-full break-words"
                style={{ ...headlineStyle, color: '#FFFFFF' }}
              >
                {greeting.headline}
              </h2>
              <p
                className="mt-[22px] max-w-full break-words italic"
                style={{ ...recipientStyle, color: '#DEC38C' }}
              >
                {salutation}
              </p>
              <p
                className="mt-[12px] max-w-[420px] break-words"
                style={{ ...bodyStyle, color: '#F2EEE6' }}
              >
                {greeting.body}
              </p>
            </div>

            <div className={`flex w-full flex-col ${alignClass}`}>
              <div className="mb-[14px] h-[1px] w-[44px]" style={{ backgroundColor: '#DEC38C' }} />
              <p className="italic" style={{ fontFamily, fontSize: `${Math.max(14, t.footerSize + 4)}px`, color: '#EFECE3' }}>
                {greeting.closing}
              </p>
              {sender && (
                <p className="mt-[4px] break-words" style={{ ...footerSenderStyle, color: '#FFFFFF' }}>
                  {sender}
                </p>
              )}
              <p className="mt-[10px] uppercase" style={{ ...footerStyle, color: '#DEC38C' }}>
                For {categoryLabel}
              </p>
            </div>
          </div>
        </div>
      );
    }

    // 12. Starlit Pine — Full-Bleed Photographic Winter Dusk
    if (config.templateId === 'nocturne') {
      return (
        <div
          ref={ref}
          className="relative flex h-[750px] w-[600px] flex-col overflow-hidden bg-navy-950 select-none"
        >
          <img
            src={TEMPLATE_PHOTOS.nocturne}
            alt="Snow-dusted pine needles against twilight blue sky"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(9,18,34,0.56) 0%, rgba(9,18,34,0.22) 58%, rgba(9,18,34,0.78) 100%)',
            }}
          />
          <div className={`relative z-10 flex h-full w-full flex-col justify-between px-[54px] py-[54px] ${alignClass}`}>
            <div className={`flex w-full flex-col ${alignClass}`}>
              <p className="uppercase" style={{ ...kickerStyle, color: '#DAC294' }}>
                {greeting.kicker}
              </p>
              <h2
                className="mt-[16px] max-w-full break-words"
                style={{ ...headlineStyle, color: '#FFFFFF' }}
              >
                {greeting.headline}
              </h2>
              <p
                className="mt-[26px] max-w-full break-words italic"
                style={{ ...recipientStyle, color: '#DAC294' }}
              >
                {salutation}
              </p>
              <p
                className="mt-[16px] max-w-[430px] break-words"
                style={{ ...bodyStyle, color: '#ECE8DE' }}
              >
                {greeting.body}
              </p>
            </div>

            <div className="flex items-end justify-between gap-4 border-t border-white/25 pt-[18px]">
              <div className="min-w-0">
                <p className="italic" style={{ fontFamily, fontSize: `${Math.max(14, t.footerSize + 4)}px`, color: '#DAC294' }}>
                  {greeting.closing}
                </p>
                {sender && (
                  <p className="mt-[4px] break-words" style={{ ...footerSenderStyle, color: '#FFFFFF' }}>
                    {sender}
                  </p>
                )}
              </div>
              <p className="shrink-0 uppercase tabular-nums" style={{ ...footerStyle, color: '#E2DDD1' }}>
                {seasonMonth} {year}
              </p>
            </div>
          </div>
        </div>
      );
    }

    // 13. Gilded Linen — Full-Bleed Cotton Paper & Evergreen Shadow
    if (config.templateId === 'goldfoil') {
      return (
        <div
          ref={ref}
          className="relative flex h-[750px] w-[600px] flex-col overflow-hidden bg-cream-50 select-none"
        >
          <img
            src={TEMPLATE_PHOTOS.goldfoil}
            alt="Archival cotton paper with evergreen shadow"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[#FAF6EE]/30" />
          <div className={`relative z-10 flex h-full w-full flex-col justify-between px-[68px] py-[74px] ${alignClass}`}>
            <div className={`mt-[88px] flex w-full flex-col ${alignClass}`}>
              <p className="uppercase" style={{ ...kickerStyle, color: '#8A6B32' }}>
                {greeting.kicker}
              </p>
              <h2
                className="mt-[16px] max-w-full break-words"
                style={{ ...headlineStyle, color: '#142236' }}
              >
                {greeting.headline}
              </h2>
              <div className="mt-[22px] h-[1px] w-[54px] bg-[#9C7835]" />
              <p
                className="mt-[24px] max-w-full break-words italic"
                style={{ ...recipientStyle, color: '#142236' }}
              >
                {salutation}
              </p>
              <p
                className="mt-[16px] max-w-[400px] break-words"
                style={{ ...bodyStyle, color: '#2B3646' }}
              >
                {greeting.body}
              </p>
            </div>

            <div className={`flex w-full flex-col ${alignClass}`}>
              <p className="italic" style={{ fontFamily, fontSize: `${Math.max(14, t.footerSize + 4)}px`, color: '#475261' }}>
                {greeting.closing}
              </p>
              {sender && (
                <p className="mt-[4px] break-words" style={{ ...footerSenderStyle, color: '#142236' }}>
                  {sender}
                </p>
              )}
              <p className="mt-[14px] uppercase tabular-nums" style={{ ...footerStyle, color: '#8A6B32' }}>
                {seasonMonth} {year} · For {categoryLabel}
              </p>
            </div>
          </div>
        </div>
      );
    }

    // 14. Cantilever — Modern Asymmetrical Overlapping Panel
    if (config.templateId === 'cantilever') {
      return (
        <div
          ref={ref}
          className="relative flex h-[750px] w-[600px] flex-col overflow-hidden select-none"
          style={{ backgroundColor: darkSurface }}
        >
          {/* Upper Dark Field */}
          <div className="flex h-[240px] w-full shrink-0 items-start justify-between px-[48px] pt-[50px]">
            <p className="uppercase" style={{ ...kickerStyle, color: accent }}>
              {greeting.kicker}
            </p>
            <span className="font-serif text-[46px] leading-none tabular-nums" style={{ color: accent }}>
              {year}
            </span>
          </div>

          {/* Asymmetrical Overlapping Pure White Sheet */}
          <div
            className={`absolute top-[132px] right-0 bottom-[42px] left-[58px] flex flex-col justify-between px-[46px] py-[48px] ${alignClass}`}
            style={{ backgroundColor: lightSheet, borderLeft: `4px solid ${accent}` }}
          >
            <div className={`flex w-full flex-col ${alignClass}`}>
              <h2
                className="max-w-full break-words"
                style={{ ...headlineStyle, fontSize: `${Math.min(t.headlineSize, 54)}px`, color: lightSheetInk }}
              >
                {greeting.headline}
              </h2>
              <div className="mt-[22px] h-[1px] w-full" style={{ backgroundColor: ruleOnLight }} />
            </div>

            <div className={`my-auto flex w-full flex-col py-[24px] ${alignClass}`}>
              <p className="max-w-full break-words" style={{ ...recipientStyle, color: accent }}>
                {salutation}
              </p>
              <p className="mt-[18px] max-w-full break-words" style={{ ...bodyStyle, color: lightSheetMuted }}>
                {greeting.body}
              </p>
            </div>

            <div className={`flex w-full flex-col ${alignClass}`}>
              <div className="mb-[18px] h-[1px] w-[48px]" style={{ backgroundColor: accent }} />
              <p style={{ fontFamily, fontSize: `${Math.max(14, t.footerSize + 4)}px`, color: lightSheetMuted }}>
                {greeting.closing}
              </p>
              {sender && (
                <p className="mt-[4px] max-w-full break-words" style={{ ...footerSenderStyle, color: lightSheetInk }}>
                  {sender}
                </p>
              )}
              <p className="mt-[14px] uppercase" style={{ ...footerStyle, color: accent }}>
                {seasonWord} · For {categoryLabel}
              </p>
            </div>
          </div>
        </div>
      );
    }

    // 15. Heirloom Press — Traditional Premium Greeting Card Layout
    if (config.templateId === 'heirloom') {
      return (
        <div
          ref={ref}
          className="flex h-[750px] w-[600px] flex-col justify-between overflow-hidden px-[54px] py-[56px] select-none"
          style={{ backgroundColor: bg, color: primary }}
        >
          {/* Rule-flanked Traditional Year Crest */}
          <div className="flex w-full items-center gap-[18px]">
            <div className="h-[1px] flex-1" style={{ backgroundColor: accent }} />
            <span
              className="uppercase tabular-nums"
              style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.26em', color: accent }}
            >
              {year}
            </span>
            <div className="h-[1px] flex-1" style={{ backgroundColor: accent }} />
          </div>

          <div className={`my-auto flex w-full flex-col py-[26px] ${alignClass}`}>
            <p className="uppercase" style={{ ...kickerStyle, color: secondary }}>
              {greeting.kicker}
            </p>
            <h2
              className="mt-[18px] max-w-full break-words"
              style={{ ...headlineStyle, color: primary }}
            >
              {greeting.headline}
            </h2>
            <p
              className="mt-[34px] max-w-full break-words italic"
              style={{ ...recipientStyle, color: accent }}
            >
              {salutation}
            </p>
            <p
              className="mt-[18px] max-w-[420px] break-words"
              style={{ ...bodyStyle, color: secondary }}
            >
              {greeting.body}
            </p>
          </div>

          {/* Boxed Traditional Edition Footer */}
          <div
            className={`flex w-full flex-col px-[24px] py-[20px] ${alignClass}`}
            style={{ border: `1px solid ${cardRule}` }}
          >
            <p className="italic" style={{ fontFamily, fontSize: `${Math.max(14, t.footerSize + 4)}px`, color: secondary }}>
              {greeting.closing}
            </p>
            {sender && (
              <p className="mt-[4px] break-words" style={{ ...footerSenderStyle, color: primary }}>
                {sender}
              </p>
            )}
            <p className="mt-[10px] uppercase tabular-nums" style={{ ...footerStyle, color: accent }}>
              {seasonMonth} {year} · For {categoryLabel}
            </p>
          </div>
        </div>
      );
    }

    // 16. Colonnade — Minimal Architectural Three-Column Bays
    return (
      <div
        ref={ref}
        className="flex h-[750px] w-[600px] flex-col overflow-hidden px-[42px] py-[48px] select-none"
        style={{ backgroundColor: bg, color: primary }}
      >
        <div
          className={`flex w-full flex-col pb-[30px] ${alignClass}`}
          style={{ borderBottom: `1px solid ${accent}` }}
        >
          <p className="uppercase" style={{ ...kickerStyle, color: accent }}>
            {greeting.kicker}
          </p>
          <h2
            className="mt-[14px] max-w-full break-words"
            style={{ ...headlineStyle, color: primary }}
          >
            {greeting.headline}
          </h2>
        </div>

        <div className="flex flex-1 flex-row">
          <div
            className="flex w-[74px] shrink-0 flex-col justify-between py-[28px] pr-[12px]"
            style={{ borderRight: `1px solid ${cardRule}` }}
          >
            <span className="uppercase tabular-nums" style={{ fontSize: '9.5px', letterSpacing: '0.18em', color: accent }}>
              {year}
            </span>
            <span className="uppercase" style={{ fontSize: '9px', letterSpacing: '0.18em', color: secondary }}>
              {seasonWord}
            </span>
          </div>

          <div className={`flex min-w-0 flex-1 flex-col justify-between px-[28px] py-[34px] ${alignClass}`}>
            <div className={`my-auto flex w-full flex-col ${alignClass}`}>
              <p className="max-w-full break-words italic" style={{ ...recipientStyle, color: accent }}>
                {salutation}
              </p>
              <p className="mt-[20px] max-w-full break-words" style={{ ...bodyStyle, color: secondary }}>
                {greeting.body}
              </p>
            </div>

            <div className={`flex w-full flex-col pt-[22px] ${alignClass}`}>
              <p className="italic" style={{ fontFamily, fontSize: `${Math.max(14, t.footerSize + 4)}px`, color: secondary }}>
                {greeting.closing}
              </p>
              {sender && (
                <p className="mt-[4px] max-w-full break-words" style={{ ...footerSenderStyle, color: primary }}>
                  {sender}
                </p>
              )}
            </div>
          </div>

          <div
            className="flex w-[74px] shrink-0 flex-col justify-between py-[28px] pl-[12px] text-right"
            style={{ borderLeft: `1px solid ${cardRule}` }}
          >
            <span className="uppercase" style={{ fontSize: '9.5px', letterSpacing: '0.18em', color: accent }}>
              {seasonMonth.slice(0, 3)}
            </span>
            <span className="uppercase" style={{ fontSize: '9px', letterSpacing: '0.16em', color: secondary }}>
              {categoryLabel}
            </span>
          </div>
        </div>

        <div
          className={`flex w-full items-center pt-[16px] ${justifyClass}`}
          style={{ borderTop: `1px solid ${accent}` }}
        >
          <span className="uppercase tabular-nums" style={{ ...footerStyle, color: accent }}>
            {seasonWord} Edition · {year}
          </span>
        </div>
      </div>
    );
  },
);
