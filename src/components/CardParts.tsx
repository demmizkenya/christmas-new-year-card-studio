import type { CSSProperties } from 'react';
import { TextAlignment } from '../data/design';
import { FittedTypography } from '../lib/cardLayout';
import { ResolvedTextStyle } from '../lib/textLayoutEngine';
import { FittedText } from './FittedText';

export function alignToItems(align: TextAlignment): CSSProperties {
  if (align === 'left') return { alignItems: 'flex-start', textAlign: 'left' };
  if (align === 'right') return { alignItems: 'flex-end', textAlign: 'right' };
  return { alignItems: 'center', textAlign: 'center' };
}

export interface CardMessageSectionProps {
  recipientResolved: ResolvedTextStyle;
  bodyResolved: ResolvedTextStyle;
  align: TextAlignment;
  fitted: FittedTypography;
  salutationColor: string;
  bodyColor: string;
  italicSalutation?: boolean;
  maxBodyWidth?: number;
  showTopRule?: boolean;
  ruleColor?: string;
}

/**
 * Guaranteed non-overlapping message zone wired to per-element text layout controls.
 */
export function CardMessageSection({
  recipientResolved,
  bodyResolved,
  align,
  fitted,
  salutationColor,
  bodyColor,
  italicSalutation = true,
  maxBodyWidth,
  showTopRule = false,
  ruleColor,
}: CardMessageSectionProps) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        width: '100%',
        minWidth: 0,
        minHeight: 0,
        gap: `${Math.max(10, Math.round(fitted.sectionGap * 0.65))}px`,
        ...alignToItems(align),
      }}
    >
      {showTopRule && ruleColor && (
        <div
          style={{
            width: '54px',
            height: '1px',
            backgroundColor: ruleColor,
            flexShrink: 0,
          }}
        />
      )}

      <FittedText
        as="p"
        resolved={recipientResolved}
        color={salutationColor}
        italic={italicSalutation}
      />

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          maxWidth:
            bodyResolved.isSingleLine || !maxBodyWidth
              ? '100%'
              : `${maxBodyWidth}px`,
          minWidth: 0,
          ...alignToItems(bodyResolved.textAlign),
        }}
      >
        <FittedText
          as="p"
          resolved={bodyResolved}
          color={bodyColor}
          weightOverride={400}
        />
      </div>
    </div>
  );
}

export interface CardSignatureFooterProps {
  variant: 'stacked' | 'split' | 'compact';
  closingResolved: ResolvedTextStyle;
  senderResolved: ResolvedTextStyle;
  footerResolved?: ResolvedTextStyle;
  dateLabel?: string;
  recipientLabel?: string;
  align: TextAlignment;
  closingColor: string;
  senderColor: string;
  metaColor: string;
  ruleColor?: string;
  accentBarColor?: string;
  italicClosing?: boolean;
  boxedBorderColor?: string;
  topBorder?: boolean;
}

/**
 * Reusable zero-collision signature & footer wired to per-element text layout controls.
 */
export function CardSignatureFooter({
  variant,
  closingResolved,
  senderResolved,
  footerResolved,
  dateLabel,
  recipientLabel,
  align,
  closingColor,
  senderColor,
  metaColor,
  ruleColor,
  accentBarColor,
  italicClosing = true,
  boxedBorderColor,
  topBorder = true,
}: CardSignatureFooterProps) {
  const hasSender = senderResolved.text.trim().length > 0;

  const wrapperBase: CSSProperties = {
    width: '100%',
    minWidth: 0,
    flexShrink: 0,
    paddingTop: topBorder || boxedBorderColor ? '16px' : 0,
    paddingBottom: boxedBorderColor ? '16px' : 0,
    paddingLeft: boxedBorderColor ? '20px' : 0,
    paddingRight: boxedBorderColor ? '20px' : 0,
    borderTop: boxedBorderColor
      ? `1px solid ${boxedBorderColor}`
      : topBorder && ruleColor
        ? `1px solid ${ruleColor}`
        : undefined,
    borderRight: boxedBorderColor ? `1px solid ${boxedBorderColor}` : undefined,
    borderBottom: boxedBorderColor ? `1px solid ${boxedBorderColor}` : undefined,
    borderLeft: boxedBorderColor ? `1px solid ${boxedBorderColor}` : undefined,
  };

  if (variant === 'split') {
    const splitMetaStyle: CSSProperties = {
      margin: 0,
      fontFamily: footerResolved?.fontFamily ?? '"Plus Jakarta Sans", system-ui, sans-serif',
      fontWeight: 500,
      fontSize: `${footerResolved?.fontSize ?? 11}px`,
      lineHeight: footerResolved?.lineHeight ?? 1.42,
      letterSpacing: `${footerResolved?.letterSpacing ?? 0.16}em`,
      textTransform: 'uppercase',
      fontVariantNumeric: 'tabular-nums',
      color: metaColor,
      overflowWrap: 'break-word',
      wordBreak: 'break-word',
    };

    const customFooterText =
      footerResolved && footerResolved.text.trim().length > 0
        ? footerResolved.text
        : null;

    return (
      <footer style={wrapperBase}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.5fr) minmax(0, 1fr)',
            columnGap: '20px',
            rowGap: '8px',
            alignItems: 'end',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              minWidth: 0,
              ...alignToItems(closingResolved.textAlign),
            }}
          >
            <FittedText
              as="p"
              resolved={closingResolved}
              color={closingColor}
              italic={italicClosing}
              weightOverride={400}
            />
            {hasSender && (
              <FittedText
                as="p"
                resolved={senderResolved}
                color={senderColor}
              />
            )}
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
              minWidth: 0,
              textAlign: 'right',
            }}
          >
            {customFooterText && footerResolved ? (
              <FittedText
                as="p"
                resolved={footerResolved}
                color={metaColor}
                uppercase
                tabularNums
                weightOverride={500}
              />
            ) : (
              <>
                {dateLabel && <p style={splitMetaStyle}>{dateLabel}</p>}
                {recipientLabel && (
                  <p style={{ ...splitMetaStyle, opacity: 0.9 }}>
                    {recipientLabel}
                  </p>
                )}
              </>
            )}
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer
      style={{
        ...wrapperBase,
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        ...alignToItems(align),
      }}
    >
      {accentBarColor && (
        <div
          style={{
            width: '48px',
            height: '1px',
            backgroundColor: accentBarColor,
            flexShrink: 0,
            marginBottom: '2px',
          }}
        />
      )}

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
          width: '100%',
          minWidth: 0,
          ...alignToItems(align),
        }}
      >
        <FittedText
          as="p"
          resolved={closingResolved}
          color={closingColor}
          italic={italicClosing}
          weightOverride={400}
        />
        {hasSender && (
          <FittedText as="p" resolved={senderResolved} color={senderColor} />
        )}
      </div>

      {variant === 'stacked' && footerResolved && footerResolved.text.trim().length > 0 && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            width: '100%',
            minWidth: 0,
            marginTop: '4px',
            ...alignToItems(footerResolved.textAlign),
          }}
        >
          <FittedText
            as="p"
            resolved={footerResolved}
            color={metaColor}
            uppercase
            tabularNums
            weightOverride={500}
          />
        </div>
      )}
    </footer>
  );
}
