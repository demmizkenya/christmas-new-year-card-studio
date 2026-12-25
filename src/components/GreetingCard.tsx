import { forwardRef, type CSSProperties } from 'react';
import { TEMPLATE_PHOTOS, getFontWeightValue } from '../data/design';
import {
  CardConfig,
  getActiveGreeting,
  getCategoryLabel,
  getRecipientSalutation,
  getSeasonYear,
} from '../data/greetings';
import { getElementLayout } from '../data/textLayout';
import { TEMPLATE_METRICS, computeFittedTypography } from '../lib/cardLayout';
import { resolveTextStyle } from '../lib/textLayoutEngine';
import {
  CardMessageSection,
  CardSignatureFooter,
  alignToItems,
} from './CardParts';
import { FittedText } from './FittedText';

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

const ROOT_STYLE: CSSProperties = {
  width: '600px',
  height: '750px',
  boxSizing: 'border-box',
  overflow: 'hidden',
  position: 'relative',
  userSelect: 'none',
};

const STATIC_KICKER_STYLE: CSSProperties = {
  margin: 0,
  fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif',
  fontSize: '10.5px',
  letterSpacing: '0.24em',
  fontWeight: 600,
  lineHeight: 1.35,
  textTransform: 'uppercase',
};

export const GreetingCard = forwardRef<HTMLDivElement, GreetingCardProps>(
  function GreetingCard({ config }, ref) {
    const greeting = getActiveGreeting(config);
    const defaultSalutation = getRecipientSalutation(
      config.recipientName,
      config.category,
    );
    const year = getSeasonYear(config.occasion);
    const categoryLabel = getCategoryLabel(config.category);
    const seasonMonth = config.occasion === 'christmas' ? 'December' : 'January';
    const seasonWord =
      config.occasion === 'christmas' ? 'Christmas' : 'New Year';
    const dateLabel = `${seasonMonth} ${year}`;
    const recipientLabel = `For ${categoryLabel}`;
    const defaultFooterText = `${dateLabel} · ${recipientLabel}`;
    const layouts = config.textLayouts ?? {};

    // Resolve actual text content for all 7 editable elements (respecting per-element overrides)
    const kickerText = layouts.kicker?.textOverride ?? greeting.kicker;
    const headlineText = layouts.headline?.textOverride ?? greeting.headline;
    const salutationText = layouts.recipient?.textOverride ?? defaultSalutation;
    const bodyText = greeting.body;
    const closingText = layouts.closing?.textOverride ?? greeting.closing;
    const senderText = config.senderName.trim();
    const footerText = layouts.footer?.textOverride ?? defaultFooterText;

    const { bg, primary, secondary, accent } = config.colors;
    const t = config.typography;
    const fontWeight = getFontWeightValue(t.fontWeight);
    const alignCss = alignToItems(t.textAlign);
    const metrics = TEMPLATE_METRICS[config.templateId];

    const fitted = computeFittedTypography({
      templateId: config.templateId,
      typography: t,
      headline: headlineText,
      salutation: salutationText,
      body: bodyText,
      closing: closingText,
      sender: senderText,
      metaText: footerText,
    });

    const isSplitFooter = metrics.footerVariant === 'split';
    const footerColWidth = isSplitFooter
      ? Math.max(150, Math.round(metrics.contentWidth * 0.58))
      : metrics.contentWidth;
    const metaColWidth = isSplitFooter
      ? Math.max(110, Math.round(metrics.contentWidth * 0.36))
      : metrics.contentWidth;

    const kickerResolved = resolveTextStyle({
      elementKey: 'kicker',
      rawText: kickerText,
      layout: getElementLayout(layouts, 'kicker'),
      defaultFontSize: 10.5,
      defaultLineHeight: 1.35,
      defaultLetterSpacing: 0.24,
      defaultFontFamilyId: 'jakarta',
      defaultFontWeight: 'bold',
      defaultAlign: t.textAlign,
      maxSlotWidth: metrics.contentWidth,
      uppercase: true,
    });

    const headlineResolved = resolveTextStyle({
      elementKey: 'headline',
      rawText: headlineText,
      layout: getElementLayout(layouts, 'headline'),
      defaultFontSize: fitted.headlineSize,
      defaultLineHeight: fitted.headlineLineHeight,
      defaultLetterSpacing: fitted.letterSpacing,
      defaultFontFamilyId: t.fontFamily,
      defaultFontWeight: t.fontWeight,
      defaultAlign: t.textAlign,
      maxSlotWidth:
        config.templateId === 'bauhaus'
          ? 340
          : config.templateId === 'colonnade'
            ? 510
            : metrics.contentWidth,
    });

    const recipientResolved = resolveTextStyle({
      elementKey: 'recipient',
      rawText: salutationText,
      layout: getElementLayout(layouts, 'recipient'),
      defaultFontSize: fitted.recipientSize,
      defaultLineHeight: fitted.recipientLineHeight,
      defaultLetterSpacing: Math.min(fitted.letterSpacing, 0.05),
      defaultFontFamilyId: t.fontFamily,
      defaultFontWeight: t.fontWeight === 'bold' ? 'medium' : 'regular',
      defaultAlign: t.textAlign,
      maxSlotWidth: metrics.contentWidth,
    });

    const bodyResolved = resolveTextStyle({
      elementKey: 'body',
      rawText: bodyText,
      layout: getElementLayout(layouts, 'body'),
      defaultFontSize: fitted.bodySize,
      defaultLineHeight: t.lineHeight || fitted.bodyLineHeight,
      defaultLetterSpacing: fitted.letterSpacing * 0.35,
      defaultFontFamilyId: t.fontFamily,
      defaultFontWeight: 'regular',
      defaultAlign: t.textAlign,
      maxSlotWidth: metrics.contentWidth,
    });

    const closingResolved = resolveTextStyle({
      elementKey: 'closing',
      rawText: closingText,
      layout: getElementLayout(layouts, 'closing'),
      defaultFontSize: fitted.closingSize,
      defaultLineHeight: 1.35,
      defaultLetterSpacing: 0,
      defaultFontFamilyId: t.fontFamily,
      defaultFontWeight: 'regular',
      defaultAlign: isSplitFooter ? 'left' : t.textAlign,
      maxSlotWidth: footerColWidth,
    });

    const senderResolved = resolveTextStyle({
      elementKey: 'sender',
      rawText: senderText,
      layout: getElementLayout(layouts, 'sender'),
      defaultFontSize: fitted.senderSize,
      defaultLineHeight: fitted.senderLineHeight,
      defaultLetterSpacing: 0,
      defaultFontFamilyId: t.fontFamily,
      defaultFontWeight: t.fontWeight === 'regular' ? 'medium' : t.fontWeight,
      defaultAlign: isSplitFooter ? 'left' : t.textAlign,
      maxSlotWidth: footerColWidth,
    });

    const footerResolved = resolveTextStyle({
      elementKey: 'footer',
      rawText: footerText,
      layout: getElementLayout(layouts, 'footer'),
      defaultFontSize: fitted.metaSize,
      defaultLineHeight: fitted.metaLineHeight,
      defaultLetterSpacing: 0.16,
      defaultFontFamilyId: 'jakarta',
      defaultFontWeight: 'medium',
      defaultAlign: isSplitFooter ? 'right' : t.textAlign,
      maxSlotWidth: metaColWidth,
      uppercase: true,
    });

    const hasCustomFooterText =
      layouts.footer?.textOverride !== null &&
      layouts.footer?.textOverride !== undefined;

    const isBgLight = getLuminance(bg) > 0.55;
    const darkSurface = isBgLight ? primary : bg;
    const darkSurfaceInk = getReadableText(darkSurface);
    const lightSheet = isBgLight ? bg : '#FAF6EE';
    const lightSheetInk = '#0E1D34';
    const lightSheetMuted = '#324156';
    const ruleOnDark = 'rgba(255,255,255,0.22)';
    const ruleOnLight = 'rgba(14,29,52,0.16)';
    const cardRule = isBgLight ? ruleOnLight : ruleOnDark;
    const gridGap = `${fitted.sectionGap}px`;

    // 1. Classic Broadsheet (Preserved Original)
    if (config.templateId === 'broadsheet') {
      return (
        <div
          ref={ref}
          style={{
            ...ROOT_STYLE,
            display: 'flex',
            flexDirection: 'column',
            padding: '34px',
            backgroundColor: bg,
            color: primary,
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateRows: 'auto minmax(0, 1fr) auto',
              rowGap: gridGap,
              width: '100%',
              height: '100%',
              boxSizing: 'border-box',
              padding: '44px 44px 40px',
              border: `1px solid ${primary}`,
            }}
          >
            <header style={{ display: 'flex', flexDirection: 'column', gap: '16px', ...alignCss }}>
              <FittedText as="p" resolved={kickerResolved} color={accent} uppercase weightOverride={600} />
              <div style={{ width: '52px', height: '1px', backgroundColor: accent, flexShrink: 0 }} />
              <FittedText as="h2" resolved={headlineResolved} color={primary} />
              <p style={{ margin: 0, fontFamily: headlineResolved.fontFamily, fontSize: '20px', fontStyle: 'italic', lineHeight: 1.2, color: accent, fontVariantNumeric: 'tabular-nums' }}>
                {year}
              </p>
            </header>

            <CardMessageSection
              recipientResolved={recipientResolved}
              bodyResolved={bodyResolved}
              align={t.textAlign}
              fitted={fitted}
              salutationColor={primary}
              bodyColor={secondary}
              maxBodyWidth={430}
            />

            <CardSignatureFooter
              variant="stacked"
              closingResolved={closingResolved}
              senderResolved={senderResolved}
              footerResolved={footerResolved}
              align={t.textAlign}
              closingColor={secondary}
              senderColor={primary}
              metaColor={accent}
              ruleColor={cardRule}
            />
          </div>
        </div>
      );
    }

    // 2. Midnight Folio (Preserved Original)
    if (config.templateId === 'midnight') {
      return (
        <div
          ref={ref}
          style={{
            ...ROOT_STYLE,
            display: 'grid',
            gridTemplateRows: 'auto auto minmax(0, 1fr) auto',
            rowGap: gridGap,
            padding: '48px 52px 44px',
            backgroundColor: bg,
            color: primary,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '24px' }}>
              <span style={{ fontFamily: '"Cormorant Garamond", Georgia, serif', fontSize: '74px', fontWeight: 400, lineHeight: 0.9, letterSpacing: '-0.03em', color: accent, fontVariantNumeric: 'tabular-nums' }}>
                {year}
              </span>
              <div style={{ paddingTop: '6px', textAlign: 'right', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <p style={{ ...STATIC_KICKER_STYLE, color: accent }}>{seasonWord}</p>
                <p style={{ ...STATIC_KICKER_STYLE, fontSize: '10px', fontWeight: 500, letterSpacing: '0.2em', color: secondary }}>
                  {recipientLabel}
                </p>
              </div>
            </div>
            <div style={{ width: '100%', height: '1px', backgroundColor: accent }} />
          </div>

          <header style={{ display: 'flex', flexDirection: 'column', gap: '14px', ...alignCss }}>
            <FittedText as="p" resolved={kickerResolved} color={accent} uppercase weightOverride={600} />
            <FittedText as="h2" resolved={headlineResolved} color={primary} />
          </header>

          <CardMessageSection
            recipientResolved={recipientResolved}
            bodyResolved={bodyResolved}
            align={t.textAlign}
            fitted={fitted}
            salutationColor={accent}
            bodyColor={secondary}
            maxBodyWidth={475}
            showTopRule
            ruleColor={accent}
          />

          <CardSignatureFooter
            variant="split"
            closingResolved={closingResolved}
            senderResolved={senderResolved}
            footerResolved={hasCustomFooterText ? footerResolved : { ...footerResolved, text: '' }}
            dateLabel={dateLabel}
            recipientLabel={recipientLabel}
            align={t.textAlign}
            closingColor={accent}
            senderColor={primary}
            metaColor={secondary}
            ruleColor={cardRule}
          />
        </div>
      );
    }

    // 3. Gallery Split (Preserved Original)
    if (config.templateId === 'split') {
      return (
        <div
          ref={ref}
          style={{
            ...ROOT_STYLE,
            display: 'grid',
            gridTemplateColumns: '190px 3px minmax(0, 1fr)',
            backgroundColor: lightSheet,
            color: lightSheetInk,
          }}
        >
          <aside
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: '46px 26px',
              boxSizing: 'border-box',
              backgroundColor: darkSurface,
              color: darkSurfaceInk,
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <p style={{ margin: 0, fontFamily: '"Cormorant Garamond", Georgia, serif', fontSize: '46px', fontWeight: 400, lineHeight: 1, letterSpacing: '-0.02em', color: accent, fontVariantNumeric: 'tabular-nums' }}>
                {year}
              </p>
              <div style={{ width: '36px', height: '1px', backgroundColor: accent }} />
              <p style={{ ...STATIC_KICKER_STYLE, fontSize: '10px', color: darkSurfaceInk }}>
                {seasonWord}
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <p style={{ ...STATIC_KICKER_STYLE, fontSize: '9.5px', fontWeight: 500, letterSpacing: '0.2em', color: accent }}>
                Prepared For
              </p>
              <p style={{ margin: 0, fontFamily: '"Cormorant Garamond", Georgia, serif', fontSize: '21px', fontWeight: 500, lineHeight: 1.25 }}>
                {categoryLabel}
              </p>
              <div style={{ width: '100%', height: '1px', backgroundColor: 'rgba(255,255,255,0.22)', marginTop: '6px' }} />
              <p style={{ ...STATIC_KICKER_STYLE, fontSize: '9.5px', fontWeight: 500, letterSpacing: '0.18em', opacity: 0.82 }}>
                {hasCustomFooterText ? footerResolved.text : `${seasonMonth} Edition`}
              </p>
            </div>
          </aside>

          <div style={{ backgroundColor: accent }} />

          <div
            style={{
              display: 'grid',
              gridTemplateRows: 'auto minmax(0, 1fr) auto',
              rowGap: gridGap,
              height: '100%',
              minWidth: 0,
              boxSizing: 'border-box',
              padding: '44px 36px 40px',
            }}
          >
            <header style={{ display: 'flex', flexDirection: 'column', gap: '14px', paddingBottom: '18px', borderBottom: `1px solid ${ruleOnLight}`, ...alignCss }}>
              <FittedText as="p" resolved={kickerResolved} color={accent} uppercase weightOverride={600} />
              <FittedText as="h2" resolved={headlineResolved} color={lightSheetInk} />
            </header>

            <CardMessageSection
              recipientResolved={recipientResolved}
              bodyResolved={bodyResolved}
              align={t.textAlign}
              fitted={fitted}
              salutationColor={lightSheetInk}
              bodyColor={lightSheetMuted}
            />

            <CardSignatureFooter
              variant="compact"
              closingResolved={closingResolved}
              senderResolved={senderResolved}
              align={t.textAlign}
              closingColor={lightSheetMuted}
              senderColor={lightSheetInk}
              metaColor={accent}
              accentBarColor={accent}
              topBorder={false}
            />
          </div>
        </div>
      );
    }

    // 4. Diplomatic Letter (Preserved Original)
    if (config.templateId === 'diplomatic') {
      return (
        <div
          ref={ref}
          style={{
            ...ROOT_STYLE,
            display: 'grid',
            gridTemplateRows: 'auto 4px minmax(0, 1fr)',
            backgroundColor: lightSheet,
            color: lightSheetInk,
          }}
        >
          <header
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: '12px',
              minHeight: '198px',
              padding: '36px 48px',
              boxSizing: 'border-box',
              backgroundColor: darkSurface,
              color: darkSurfaceInk,
              ...alignCss,
            }}
          >
            <FittedText as="p" resolved={kickerResolved} color={accent} uppercase weightOverride={600} />
            <FittedText as="h2" resolved={headlineResolved} color={darkSurfaceInk} />
            <p style={{ ...STATIC_KICKER_STYLE, fontWeight: 500, opacity: 0.82, fontVariantNumeric: 'tabular-nums' }}>
              {seasonWord} · {year}
            </p>
          </header>

          <div style={{ backgroundColor: accent }} />

          <div
            style={{
              display: 'grid',
              gridTemplateRows: 'auto minmax(0, 1fr) auto',
              rowGap: `${Math.max(14, Math.round(fitted.sectionGap * 0.85))}px`,
              minHeight: 0,
              boxSizing: 'border-box',
              padding: '32px 54px 36px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '14px', borderBottom: `1px solid ${ruleOnLight}`, gap: '16px' }}>
              <span style={{ ...STATIC_KICKER_STYLE, fontSize: '10px', color: lightSheetMuted }}>
                Personal Correspondence
              </span>
              <span style={{ ...STATIC_KICKER_STYLE, fontSize: '10px', fontWeight: 500, color: accent, fontVariantNumeric: 'tabular-nums' }}>
                {dateLabel}
              </span>
            </div>

            <CardMessageSection
              recipientResolved={recipientResolved}
              bodyResolved={bodyResolved}
              align={t.textAlign}
              fitted={fitted}
              salutationColor={lightSheetInk}
              bodyColor={lightSheetMuted}
              maxBodyWidth={475}
            />

            <CardSignatureFooter
              variant="split"
              closingResolved={closingResolved}
              senderResolved={senderResolved}
              footerResolved={hasCustomFooterText ? footerResolved : { ...footerResolved, text: '' }}
              recipientLabel={recipientLabel}
              align={t.textAlign}
              closingColor={lightSheetMuted}
              senderColor={lightSheetInk}
              metaColor={accent}
              ruleColor={ruleOnLight}
            />
          </div>
        </div>
      );
    }

    // 5. Monograph — Minimalist Editorial Layout
    if (config.templateId === 'monograph') {
      return (
        <div
          ref={ref}
          style={{
            ...ROOT_STYLE,
            display: 'grid',
            gridTemplateRows: 'auto auto minmax(0, 1fr) auto',
            rowGap: gridGap,
            padding: '54px 62px 50px',
            backgroundColor: bg,
            color: primary,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
            <span style={{ ...STATIC_KICKER_STYLE, fontSize: '10px', color: accent }}>
              {seasonWord} Edition
            </span>
            <span style={{ ...STATIC_KICKER_STYLE, fontSize: '10px', fontWeight: 500, color: secondary, fontVariantNumeric: 'tabular-nums' }}>
              No. {year}
            </span>
          </div>

          <header style={{ display: 'flex', flexDirection: 'column', gap: '14px', paddingBottom: '20px', borderBottom: `1px solid ${cardRule}`, ...alignCss }}>
            <FittedText as="p" resolved={{ ...kickerResolved, fontSize: Math.max(13, kickerResolved.fontSize), letterSpacing: kickerResolved.letterSpacing * 0.4 }} color={accent} italic />
            <FittedText as="h2" resolved={headlineResolved} color={primary} />
          </header>

          <CardMessageSection
            recipientResolved={recipientResolved}
            bodyResolved={bodyResolved}
            align={t.textAlign}
            fitted={fitted}
            salutationColor={primary}
            bodyColor={secondary}
            maxBodyWidth={450}
          />

          <CardSignatureFooter
            variant="split"
            closingResolved={closingResolved}
            senderResolved={senderResolved}
            footerResolved={hasCustomFooterText ? footerResolved : { ...footerResolved, text: '' }}
            dateLabel={dateLabel}
            recipientLabel={recipientLabel}
            align={t.textAlign}
            closingColor={secondary}
            senderColor={primary}
            metaColor={accent}
            ruleColor={accent}
          />
        </div>
      );
    }

    // 6. Grand Marque — Luxury Typographic Composition
    if (config.templateId === 'marque') {
      return (
        <div
          ref={ref}
          style={{
            ...ROOT_STYLE,
            display: 'grid',
            gridTemplateRows: 'auto auto minmax(0, 1fr) auto',
            rowGap: `${Math.max(14, Math.round(fitted.sectionGap * 0.85))}px`,
            padding: '48px 50px 44px',
            backgroundColor: bg,
            color: primary,
          }}
        >
          <header
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
              padding: '30px 0',
              borderTop: `2px solid ${accent}`,
              borderBottom: `2px solid ${accent}`,
              ...alignCss,
            }}
          >
            <FittedText as="p" resolved={kickerResolved} color={accent} uppercase weightOverride={600} />
            <FittedText as="h2" resolved={headlineResolved} color={primary} />
          </header>

          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{ width: '1px', height: '32px', backgroundColor: accent }} />
          </div>

          <CardMessageSection
            recipientResolved={recipientResolved}
            bodyResolved={bodyResolved}
            align={t.textAlign}
            fitted={fitted}
            salutationColor={accent}
            bodyColor={secondary}
            maxBodyWidth={440}
          />

          <CardSignatureFooter
            variant="stacked"
            closingResolved={closingResolved}
            senderResolved={senderResolved}
            footerResolved={footerResolved}
            align={t.textAlign}
            closingColor={secondary}
            senderColor={primary}
            metaColor={accent}
            ruleColor={cardRule}
          />
        </div>
      );
    }

    // 7. Classic Parlor — Classic Christmas Card Design
    if (config.templateId === 'parlor') {
      return (
        <div
          ref={ref}
          style={{
            ...ROOT_STYLE,
            display: 'flex',
            flexDirection: 'column',
            padding: '24px',
            backgroundColor: bg,
            color: primary,
          }}
        >
          <div style={{ display: 'flex', flex: 1, flexDirection: 'column', padding: '10px', border: `1px solid ${accent}`, minHeight: 0 }}>
            <div
              style={{
                display: 'grid',
                gridTemplateRows: 'auto auto minmax(0, 1fr) auto',
                rowGap: `${Math.max(14, Math.round(fitted.sectionGap * 0.8))}px`,
                width: '100%',
                height: '100%',
                boxSizing: 'border-box',
                padding: '36px 40px 34px',
                border: `2px solid ${accent}`,
              }}
            >
              <div
                style={{
                  ...STATIC_KICKER_STYLE,
                  padding: '10px 14px',
                  textAlign: 'center',
                  backgroundColor: accent,
                  color: getReadableText(accent),
                }}
              >
                {kickerText} · {year}
              </div>

              <header style={{ display: 'flex', flexDirection: 'column', gap: '16px', ...alignCss }}>
                <FittedText as="h2" resolved={headlineResolved} color={primary} />
                <div style={{ width: '76px', height: '1px', backgroundColor: accent }} />
              </header>

              <CardMessageSection
                recipientResolved={recipientResolved}
                bodyResolved={bodyResolved}
                align={t.textAlign}
                fitted={fitted}
                salutationColor={accent}
                bodyColor={secondary}
                maxBodyWidth={415}
              />

              <CardSignatureFooter
                variant="stacked"
                closingResolved={closingResolved}
                senderResolved={senderResolved}
                footerResolved={footerResolved}
                align={t.textAlign}
                closingColor={secondary}
                senderColor={primary}
                metaColor={accent}
                ruleColor={cardRule}
              />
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
          style={{
            ...ROOT_STYLE,
            display: 'grid',
            gridTemplateRows: 'auto minmax(0, 1fr)',
            backgroundColor: lightSheet,
            color: lightSheetInk,
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '196px minmax(0, 1fr)',
              minHeight: '220px',
              borderBottom: `2px solid ${darkSurface}`,
            }}
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '28px',
                backgroundColor: darkSurface,
                color: darkSurfaceInk,
              }}
            >
              <span style={{ ...STATIC_KICKER_STYLE, color: accent }}>{seasonWord}</span>
              <span style={{ fontFamily: '"Cormorant Garamond", Georgia, serif', fontSize: '52px', lineHeight: 1, color: accent, fontVariantNumeric: 'tabular-nums' }}>
                {year}
              </span>
            </div>

            <header style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: '10px', padding: '28px 32px', minWidth: 0, ...alignCss }}>
              <FittedText as="p" resolved={kickerResolved} color={accent} uppercase weightOverride={600} />
              <FittedText as="h2" resolved={headlineResolved} color={lightSheetInk} />
            </header>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '196px minmax(0, 1fr)', minHeight: 0 }}>
            <aside
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '28px',
                borderRight: `1px solid ${ruleOnLight}`,
                minWidth: 0,
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <p style={{ ...STATIC_KICKER_STYLE, fontSize: '9.5px', color: accent }}>Category</p>
                <p style={{ margin: 0, fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif', fontSize: '15px', fontWeight: 600, color: lightSheetInk }}>
                  {categoryLabel}
                </p>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ width: '32px', height: '3px', backgroundColor: accent }} />
                <p style={{ ...STATIC_KICKER_STYLE, fontSize: `${footerResolved.fontSize}px`, fontWeight: 500, letterSpacing: '0.16em', color: lightSheetMuted, fontVariantNumeric: 'tabular-nums' }}>
                  {hasCustomFooterText ? footerResolved.text : (
                    <>
                      {seasonMonth}
                      <br />
                      {year}
                    </>
                  )}
                </p>
              </div>
            </aside>

            <div
              style={{
                display: 'grid',
                gridTemplateRows: 'minmax(0, 1fr) auto',
                rowGap: gridGap,
                padding: '32px 34px',
                minHeight: 0,
                minWidth: 0,
              }}
            >
              <CardMessageSection
                recipientResolved={recipientResolved}
                bodyResolved={bodyResolved}
                align={t.textAlign}
                fitted={fitted}
                salutationColor={lightSheetInk}
                bodyColor={lightSheetMuted}
                italicSalutation={false}
              />

              <CardSignatureFooter
                variant="compact"
                closingResolved={closingResolved}
                senderResolved={senderResolved}
                align={t.textAlign}
                closingColor={lightSheetMuted}
                senderColor={lightSheetInk}
                metaColor={accent}
                ruleColor={ruleOnLight}
                italicClosing={false}
              />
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
          style={{
            ...ROOT_STYLE,
            display: 'flex',
            padding: '44px',
            backgroundColor: darkSurface,
          }}
        >
          <div style={{ display: 'flex', flex: 1, padding: '12px', backgroundColor: lightSheet, border: `2px solid ${accent}`, minHeight: 0 }}>
            <div
              style={{
                display: 'grid',
                gridTemplateRows: 'auto minmax(0, 1fr) auto',
                rowGap: gridGap,
                width: '100%',
                height: '100%',
                boxSizing: 'border-box',
                padding: '36px 38px',
                border: `1px solid ${ruleOnLight}`,
              }}
            >
              <header style={{ display: 'flex', flexDirection: 'column', gap: '16px', ...alignCss }}>
                <FittedText as="p" resolved={kickerResolved} color={accent} uppercase weightOverride={600} />
                <FittedText as="h2" resolved={headlineResolved} color={lightSheetInk} />
              </header>

              <CardMessageSection
                recipientResolved={recipientResolved}
                bodyResolved={bodyResolved}
                align={t.textAlign}
                fitted={fitted}
                salutationColor={lightSheetInk}
                bodyColor={lightSheetMuted}
              />

              <CardSignatureFooter
                variant="stacked"
                closingResolved={closingResolved}
                senderResolved={senderResolved}
                footerResolved={footerResolved}
                align={t.textAlign}
                closingColor={lightSheetMuted}
                senderColor={lightSheetInk}
                metaColor={accent}
                accentBarColor={accent}
                topBorder={false}
              />
            </div>
          </div>
        </div>
      );
    }

    // 10. Winter Solstice — Full-Bleed Photographic Evergreen Layout
    if (config.templateId === 'solstice') {
      return (
        <div ref={ref} style={{ ...ROOT_STYLE, backgroundColor: '#0A1514' }}>
          <img
            src={TEMPLATE_PHOTOS.solstice}
            alt="Evergreen branch still life"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(14,22,20,0.68) 0%, rgba(14,22,20,0.38) 54%, rgba(14,22,20,0.82) 100%)',
            }}
          />
          <div
            style={{
              position: 'relative',
              zIndex: 10,
              display: 'grid',
              gridTemplateRows: 'auto minmax(0, 1fr) auto',
              rowGap: gridGap,
              width: '100%',
              height: '100%',
              boxSizing: 'border-box',
              padding: '50px 54px 46px',
            }}
          >
            <header style={{ display: 'flex', flexDirection: 'column', gap: '16px', ...alignCss }}>
              <FittedText as="p" resolved={kickerResolved} color="#E2C98E" uppercase weightOverride={600} />
              <FittedText as="h2" resolved={headlineResolved} color="#FAF7F0" />
              <div style={{ width: '52px', height: '1px', backgroundColor: '#E2C98E' }} />
            </header>

            <CardMessageSection
              recipientResolved={recipientResolved}
              bodyResolved={bodyResolved}
              align={t.textAlign}
              fitted={fitted}
              salutationColor="#FAF7F0"
              bodyColor="#EFECE3"
              maxBodyWidth={440}
            />

            <CardSignatureFooter
              variant="stacked"
              closingResolved={closingResolved}
              senderResolved={senderResolved}
              footerResolved={footerResolved}
              align={t.textAlign}
              closingColor="#E2C98E"
              senderColor="#FFFFFF"
              metaColor="#E4DFD5"
              ruleColor="rgba(226,201,142,0.45)"
            />
          </div>
        </div>
      );
    }

    // 11. Hearth & Taper — Full-Bleed Photographic Beeswax Candles
    if (config.templateId === 'candlelight') {
      return (
        <div ref={ref} style={{ ...ROOT_STYLE, backgroundColor: '#0A121A' }}>
          <img
            src={TEMPLATE_PHOTOS.candlelight}
            alt="Minimal ivory beeswax taper candles"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(12,20,28,0.72) 0%, rgba(12,20,28,0.34) 54%, rgba(12,20,28,0.84) 100%)',
            }}
          />
          <div
            style={{
              position: 'relative',
              zIndex: 10,
              display: 'grid',
              gridTemplateRows: 'auto minmax(0, 1fr) auto',
              rowGap: gridGap,
              width: '100%',
              height: '100%',
              boxSizing: 'border-box',
              padding: '48px 54px 44px',
            }}
          >
            <header style={{ display: 'flex', flexDirection: 'column', gap: '14px', ...alignCss }}>
              <FittedText as="p" resolved={kickerResolved} color="#DEC38C" uppercase weightOverride={600} />
              <FittedText as="h2" resolved={headlineResolved} color="#FFFFFF" />
            </header>

            <CardMessageSection
              recipientResolved={recipientResolved}
              bodyResolved={bodyResolved}
              align={t.textAlign}
              fitted={fitted}
              salutationColor="#DEC38C"
              bodyColor="#F2EEE6"
              maxBodyWidth={430}
            />

            <CardSignatureFooter
              variant="stacked"
              closingResolved={closingResolved}
              senderResolved={senderResolved}
              footerResolved={footerResolved}
              align={t.textAlign}
              closingColor="#EFECE3"
              senderColor="#FFFFFF"
              metaColor="#DEC38C"
              accentBarColor="#DEC38C"
              topBorder={false}
            />
          </div>
        </div>
      );
    }

    // 12. Starlit Pine — Full-Bleed Photographic Winter Dusk
    if (config.templateId === 'nocturne') {
      return (
        <div ref={ref} style={{ ...ROOT_STYLE, backgroundColor: '#08111F' }}>
          <img
            src={TEMPLATE_PHOTOS.nocturne}
            alt="Snow-dusted pine needles against twilight blue sky"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(9,18,34,0.62) 0%, rgba(9,18,34,0.28) 54%, rgba(9,18,34,0.84) 100%)',
            }}
          />
          <div
            style={{
              position: 'relative',
              zIndex: 10,
              display: 'grid',
              gridTemplateRows: 'auto minmax(0, 1fr) auto',
              rowGap: gridGap,
              width: '100%',
              height: '100%',
              boxSizing: 'border-box',
              padding: '50px 54px 46px',
            }}
          >
            <header style={{ display: 'flex', flexDirection: 'column', gap: '14px', ...alignCss }}>
              <FittedText as="p" resolved={kickerResolved} color="#DAC294" uppercase weightOverride={600} />
              <FittedText as="h2" resolved={headlineResolved} color="#FFFFFF" />
            </header>

            <CardMessageSection
              recipientResolved={recipientResolved}
              bodyResolved={bodyResolved}
              align={t.textAlign}
              fitted={fitted}
              salutationColor="#DAC294"
              bodyColor="#ECE8DE"
              maxBodyWidth={440}
            />

            <CardSignatureFooter
              variant="split"
              closingResolved={closingResolved}
              senderResolved={senderResolved}
              footerResolved={hasCustomFooterText ? footerResolved : { ...footerResolved, text: '' }}
              dateLabel={dateLabel}
              recipientLabel={recipientLabel}
              align={t.textAlign}
              closingColor="#DAC294"
              senderColor="#FFFFFF"
              metaColor="#E2DDD1"
              ruleColor="rgba(255,255,255,0.3)"
            />
          </div>
        </div>
      );
    }

    // 13. Gilded Linen — Full-Bleed Cotton Paper & Evergreen Shadow
    if (config.templateId === 'goldfoil') {
      return (
        <div ref={ref} style={{ ...ROOT_STYLE, backgroundColor: '#FAF6EE' }}>
          <img
            src={TEMPLATE_PHOTOS.goldfoil}
            alt="Archival cotton paper with evergreen shadow"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(250,246,238,0.38)' }} />
          <div
            style={{
              position: 'relative',
              zIndex: 10,
              display: 'grid',
              gridTemplateRows: 'auto minmax(0, 1fr) auto',
              rowGap: `${Math.max(14, Math.round(fitted.sectionGap * 0.85))}px`,
              width: '100%',
              height: '100%',
              boxSizing: 'border-box',
              padding: '150px 68px 66px',
            }}
          >
            <header style={{ display: 'flex', flexDirection: 'column', gap: '14px', ...alignCss }}>
              <FittedText as="p" resolved={kickerResolved} color="#8A6B32" uppercase weightOverride={600} />
              <FittedText as="h2" resolved={headlineResolved} color="#142236" />
              <div style={{ width: '52px', height: '1px', backgroundColor: '#9C7835' }} />
            </header>

            <CardMessageSection
              recipientResolved={recipientResolved}
              bodyResolved={bodyResolved}
              align={t.textAlign}
              fitted={fitted}
              salutationColor="#142236"
              bodyColor="#2B3646"
              maxBodyWidth={410}
            />

            <CardSignatureFooter
              variant="stacked"
              closingResolved={closingResolved}
              senderResolved={senderResolved}
              footerResolved={footerResolved}
              align={t.textAlign}
              closingColor="#475261"
              senderColor="#142236"
              metaColor="#8A6B32"
              ruleColor="rgba(20,34,54,0.2)"
            />
          </div>
        </div>
      );
    }

    // 14. Cantilever — Modern Asymmetrical Overlapping Panel (Pure CSS Grid)
    if (config.templateId === 'cantilever') {
      return (
        <div
          ref={ref}
          style={{
            ...ROOT_STYLE,
            display: 'grid',
            gridTemplateColumns: '56px minmax(0, 1fr)',
            gridTemplateRows: '124px minmax(0, 1fr) 42px',
            backgroundColor: darkSurface,
          }}
        >
          <div
            style={{
              gridColumn: '1 / 3',
              gridRow: '1 / 2',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 46px',
              boxSizing: 'border-box',
              gap: '16px',
            }}
          >
            <FittedText as="p" resolved={{ ...kickerResolved, textAlign: 'left' }} color={accent} uppercase weightOverride={600} />
            <span style={{ fontFamily: '"Cormorant Garamond", Georgia, serif', fontSize: '46px', lineHeight: 1, color: accent, fontVariantNumeric: 'tabular-nums', flexShrink: 0 }}>
              {year}
            </span>
          </div>

          <div
            style={{
              gridColumn: '2 / 3',
              gridRow: '2 / 3',
              display: 'grid',
              gridTemplateRows: 'auto minmax(0, 1fr) auto',
              rowGap: `${Math.max(14, Math.round(fitted.sectionGap * 0.85))}px`,
              padding: '42px 44px 38px',
              boxSizing: 'border-box',
              minHeight: 0,
              minWidth: 0,
              backgroundColor: lightSheet,
              borderLeft: `4px solid ${accent}`,
            }}
          >
            <header style={{ display: 'flex', flexDirection: 'column', gap: '16px', paddingBottom: '18px', borderBottom: `1px solid ${ruleOnLight}`, ...alignCss }}>
              <FittedText as="h2" resolved={headlineResolved} color={lightSheetInk} />
            </header>

            <CardMessageSection
              recipientResolved={recipientResolved}
              bodyResolved={bodyResolved}
              align={t.textAlign}
              fitted={fitted}
              salutationColor={accent}
              bodyColor={lightSheetMuted}
              italicSalutation={false}
            />

            <CardSignatureFooter
              variant="stacked"
              closingResolved={closingResolved}
              senderResolved={senderResolved}
              footerResolved={footerResolved}
              align={t.textAlign}
              closingColor={lightSheetMuted}
              senderColor={lightSheetInk}
              metaColor={accent}
              accentBarColor={accent}
              topBorder={false}
              italicClosing={false}
            />
          </div>
        </div>
      );
    }

    // 15. Heirloom Press — Traditional Premium Greeting Card Layout
    if (config.templateId === 'heirloom') {
      return (
        <div
          ref={ref}
          style={{
            ...ROOT_STYLE,
            display: 'grid',
            gridTemplateRows: 'auto auto minmax(0, 1fr) auto',
            rowGap: gridGap,
            padding: '50px 54px 48px',
            backgroundColor: bg,
            color: primary,
          }}
        >
          <div style={{ display: 'flex', width: '100%', alignItems: 'center', gap: '18px' }}>
            <div style={{ height: '1px', flex: 1, backgroundColor: accent }} />
            <span style={{ ...STATIC_KICKER_STYLE, fontSize: '11px', letterSpacing: '0.26em', color: accent, fontVariantNumeric: 'tabular-nums' }}>
              {year}
            </span>
            <div style={{ height: '1px', flex: 1, backgroundColor: accent }} />
          </div>

          <header style={{ display: 'flex', flexDirection: 'column', gap: '14px', ...alignCss }}>
            <FittedText as="p" resolved={kickerResolved} color={secondary} uppercase weightOverride={600} />
            <FittedText as="h2" resolved={headlineResolved} color={primary} />
          </header>

          <CardMessageSection
            recipientResolved={recipientResolved}
            bodyResolved={bodyResolved}
            align={t.textAlign}
            fitted={fitted}
            salutationColor={accent}
            bodyColor={secondary}
            maxBodyWidth={425}
          />

          <CardSignatureFooter
            variant="stacked"
            closingResolved={closingResolved}
            senderResolved={senderResolved}
            footerResolved={footerResolved}
            align={t.textAlign}
            closingColor={secondary}
            senderColor={primary}
            metaColor={accent}
            boxedBorderColor={cardRule}
          />
        </div>
      );
    }

    // 16. Colonnade — Minimal Architectural Three-Column Bays
    return (
      <div
        ref={ref}
        style={{
          ...ROOT_STYLE,
          display: 'grid',
          gridTemplateRows: 'auto minmax(0, 1fr) auto',
          padding: '44px 40px',
          backgroundColor: bg,
          color: primary,
        }}
      >
        <header
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            paddingBottom: '24px',
            borderBottom: `1px solid ${accent}`,
            ...alignCss,
          }}
        >
          <FittedText as="p" resolved={kickerResolved} color={accent} uppercase weightOverride={600} />
          <FittedText as="h2" resolved={headlineResolved} color={primary} />
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: '74px minmax(0, 1fr) 74px', minHeight: 0 }}>
          <aside
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: '24px 12px 24px 0',
              borderRight: `1px solid ${cardRule}`,
            }}
          >
            <span style={{ ...STATIC_KICKER_STYLE, fontSize: '9.5px', letterSpacing: '0.16em', color: accent, fontVariantNumeric: 'tabular-nums' }}>
              {year}
            </span>
            <span style={{ ...STATIC_KICKER_STYLE, fontSize: '9px', fontWeight: 500, letterSpacing: '0.14em', color: secondary }}>
              {seasonWord}
            </span>
          </aside>

          <div
            style={{
              display: 'grid',
              gridTemplateRows: 'minmax(0, 1fr) auto',
              rowGap: gridGap,
              padding: '28px 24px',
              minHeight: 0,
              minWidth: 0,
            }}
          >
            <CardMessageSection
              recipientResolved={recipientResolved}
              bodyResolved={bodyResolved}
              align={t.textAlign}
              fitted={fitted}
              salutationColor={accent}
              bodyColor={secondary}
            />

            <CardSignatureFooter
              variant="compact"
              closingResolved={closingResolved}
              senderResolved={senderResolved}
              align={t.textAlign}
              closingColor={secondary}
              senderColor={primary}
              metaColor={accent}
              topBorder={false}
            />
          </div>

          <aside
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: '24px 0 24px 12px',
              borderLeft: `1px solid ${cardRule}`,
              textAlign: 'right',
            }}
          >
            <span style={{ ...STATIC_KICKER_STYLE, fontSize: '9.5px', letterSpacing: '0.16em', color: accent }}>
              {seasonMonth.slice(0, 3)}
            </span>
            <span style={{ ...STATIC_KICKER_STYLE, fontSize: '9px', fontWeight: 500, letterSpacing: '0.12em', color: secondary }}>
              {categoryLabel}
            </span>
          </aside>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent:
              footerResolved.textAlign === 'left'
                ? 'flex-start'
                : footerResolved.textAlign === 'right'
                  ? 'flex-end'
                  : 'center',
            paddingTop: '14px',
            borderTop: `1px solid ${accent}`,
          }}
        >
          <FittedText
            as="span"
            resolved={hasCustomFooterText ? footerResolved : { ...footerResolved, text: `${seasonWord} Edition · ${year}` }}
            color={accent}
            uppercase
            tabularNums
            weightOverride={500}
          />
        </div>
      </div>
    );
  },
);
