import type { CSSProperties } from 'react';
import { TextAlignment } from '../data/design';
import { FittedTypography } from '../lib/cardLayout';

export function alignToItems(align: TextAlignment): CSSProperties {
  if (align === 'left') return { alignItems: 'flex-start', textAlign: 'left' };
  if (align === 'right') return { alignItems: 'flex-end', textAlign: 'right' };
  return { alignItems: 'center', textAlign: 'center' };
}

export interface CardMessageSectionProps {
  salutation: string;
  body: string;
  fontFamily: string;
  fontWeight: number;
  align: TextAlignment;
  fitted: FittedTypography;
  salutationColor: string;
  bodyColor: string;
  italicSalutation?: boolean;
  maxBodyWidth?: number;
  /** Optional accent divider rendered cleanly above salutation */
  showTopRule?: boolean;
  ruleColor?: string;
}

/**
 * Guaranteed non-overlapping message zone:
 * Preserves explicit newlines (white-space: pre-line), wraps safely, and isolates
 * salutation and body in independent flex rows with explicit gap.
 */
export function CardMessageSection({
  salutation,
  body,
  fontFamily,
  fontWeight,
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

      <p
        style={{
          margin: 0,
          maxWidth: '100%',
          fontFamily,
          fontWeight: Math.max(400, fontWeight - 100),
          fontSize: `${fitted.recipientSize}px`,
          lineHeight: fitted.recipientLineHeight,
          letterSpacing: `${Math.min(fitted.letterSpacing, 0.05)}em`,
          fontStyle: italicSalutation ? 'italic' : 'normal',
          color: salutationColor,
          overflowWrap: 'break-word',
          wordBreak: 'break-word',
        }}
      >
        {salutation}
      </p>

      <p
        style={{
          margin: 0,
          width: '100%',
          maxWidth: maxBodyWidth ? `${maxBodyWidth}px` : '100%',
          fontFamily,
          fontWeight: 400,
          fontSize: `${fitted.bodySize}px`,
          lineHeight: fitted.bodyLineHeight,
          letterSpacing: `${fitted.letterSpacing * 0.35}em`,
          color: bodyColor,
          whiteSpace: 'pre-line',
          overflowWrap: 'break-word',
          wordBreak: 'break-word',
        }}
      >
        {body}
      </p>
    </div>
  );
}

export interface CardSignatureFooterProps {
  variant: 'stacked' | 'split' | 'compact';
  closing: string;
  sender: string;
  dateLabel?: string;
  recipientLabel?: string;
  fontFamily: string;
  fontWeight: number;
  align: TextAlignment;
  fitted: FittedTypography;
  closingColor: string;
  senderColor: string;
  metaColor: string;
  ruleColor?: string;
  accentBarColor?: string;
  italicClosing?: boolean;
  boxedBorderColor?: string;
  /** Render explicit inline border top separator */
  topBorder?: boolean;
}

/**
 * Reusable, zero-collision signature & footer architecture.
 * Uses CSS Grid and explicit row/column gaps so closing greeting, sender name,
 * date, and recipient designation can never overlap regardless of text length
 * or font size.
 */
export function CardSignatureFooter({
  variant,
  closing,
  sender,
  dateLabel,
  recipientLabel,
  fontFamily,
  fontWeight,
  align,
  fitted,
  closingColor,
  senderColor,
  metaColor,
  ruleColor,
  accentBarColor,
  italicClosing = true,
  boxedBorderColor,
  topBorder = true,
}: CardSignatureFooterProps) {
  const metaCombined = [dateLabel, recipientLabel].filter(Boolean).join(' · ');

  const closingStyle: CSSProperties = {
    margin: 0,
    fontFamily,
    fontWeight: 400,
    fontStyle: italicClosing ? 'italic' : 'normal',
    fontSize: `${fitted.closingSize}px`,
    lineHeight: 1.35,
    color: closingColor,
    overflowWrap: 'break-word',
    wordBreak: 'break-word',
  };

  const senderStyle: CSSProperties = {
    margin: 0,
    fontFamily,
    fontWeight: Math.min(700, Math.max(500, fontWeight)),
    fontSize: `${fitted.senderSize}px`,
    lineHeight: fitted.senderLineHeight,
    color: senderColor,
    overflowWrap: 'break-word',
    wordBreak: 'break-word',
  };

  const metaStyle: CSSProperties = {
    margin: 0,
    fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif',
    fontWeight: 500,
    fontSize: `${fitted.metaSize}px`,
    lineHeight: fitted.metaLineHeight,
    letterSpacing: '0.16em',
    textTransform: 'uppercase',
    fontVariantNumeric: 'tabular-nums',
    color: metaColor,
    overflowWrap: 'break-word',
    wordBreak: 'break-word',
  };

  const wrapperBase: CSSProperties = {
    width: '100%',
    minWidth: 0,
    flexShrink: 0,
    paddingTop: topBorder || boxedBorderColor ? '16px' : 0,
    paddingBottom: boxedBorderColor ? '16px' : 0,
    paddingLeft: boxedBorderColor ? '20px' : 0,
    paddingRight: boxedBorderColor ? '20px' : 0,
    borderTop:
      boxedBorderColor
        ? `1px solid ${boxedBorderColor}`
        : topBorder && ruleColor
          ? `1px solid ${ruleColor}`
          : undefined,
    borderRight: boxedBorderColor ? `1px solid ${boxedBorderColor}` : undefined,
    borderBottom: boxedBorderColor ? `1px solid ${boxedBorderColor}` : undefined,
    borderLeft: boxedBorderColor ? `1px solid ${boxedBorderColor}` : undefined,
  };

  if (variant === 'split') {
    return (
      <footer style={wrapperBase}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.55fr) minmax(0, 1fr)',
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
              textAlign: 'left',
            }}
          >
            <p style={closingStyle}>{closing}</p>
            {sender && <p style={senderStyle}>{sender}</p>}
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
            {dateLabel && <p style={metaStyle}>{dateLabel}</p>}
            {recipientLabel && (
              <p style={{ ...metaStyle, opacity: 0.9 }}>{recipientLabel}</p>
            )}
          </div>
        </div>
      </footer>
    );
  }

  // Stacked & Compact variants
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
        <p style={closingStyle}>{closing}</p>
        {sender && <p style={senderStyle}>{sender}</p>}
      </div>

      {variant === 'stacked' && metaCombined && (
        <p style={{ ...metaStyle, marginTop: '4px' }}>{metaCombined}</p>
      )}
    </footer>
  );
}
