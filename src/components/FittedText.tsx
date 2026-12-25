import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { ResolvedTextStyle } from '../lib/textLayoutEngine';

interface FittedTextProps {
  as?: 'p' | 'h2' | 'span';
  resolved: ResolvedTextStyle;
  color: string;
  italic?: boolean;
  uppercase?: boolean;
  tabularNums?: boolean;
  weightOverride?: number;
  className?: string;
}

/**
 * Reusable text renderer that enforces Single Line shrink-to-fit using real
 * DOM width measurement, preserves manual newlines in Multiple Lines mode,
 * and ensures zero horizontal clipping in both live preview and PNG exports.
 */
export function FittedText({
  as = 'p',
  resolved,
  color,
  italic = false,
  uppercase = false,
  tabularNums = false,
  weightOverride,
  className,
}: FittedTextProps) {
  const elRef = useRef<HTMLElement | null>(null);
  const [measuredSize, setMeasuredSize] = useState<number>(resolved.fontSize);

  // Sync baseline whenever inputs change
  useLayoutEffect(() => {
    const el = elRef.current;
    if (!el) {
      setMeasuredSize(resolved.fontSize);
      return;
    }

    if (!resolved.isSingleLine) {
      if (measuredSize !== resolved.fontSize) {
        setMeasuredSize(resolved.fontSize);
      }
      return;
    }

    // Temporarily apply desired font size to measure exact rendered single-line width
    el.style.fontSize = `${resolved.fontSize}px`;
    const parent = el.parentElement;
    const parentWidth = parent ? parent.clientWidth : 0;

    let nextSize = resolved.fontSize;
    if (parentWidth > 20 && el.scrollWidth > parentWidth + 0.5) {
      const ratio = parentWidth / el.scrollWidth;
      nextSize = Math.max(
        resolved.minFontSize,
        Math.floor(resolved.fontSize * ratio * 0.985),
      );
      el.style.fontSize = `${nextSize}px`;

      // Second precision pass if glyph hinting still nudges past parentWidth
      if (el.scrollWidth > parentWidth + 0.5 && nextSize > resolved.minFontSize) {
        nextSize = Math.max(resolved.minFontSize, nextSize - 1);
        el.style.fontSize = `${nextSize}px`;
      }
    }

    if (nextSize !== measuredSize) {
      setMeasuredSize(nextSize);
    }
  }, [
    resolved.text,
    resolved.fontSize,
    resolved.fontFamily,
    resolved.fontWeight,
    resolved.letterSpacing,
    resolved.isSingleLine,
    resolved.minFontSize,
    resolved.containerWidthPct,
    weightOverride,
    uppercase,
    italic,
  ]);

  const widthPct =
    resolved.containerWidthPct < 100
      ? `${resolved.containerWidthPct}%`
      : '100%';

  const style: CSSProperties = {
    margin: 0,
    width: resolved.isSingleLine ? (as === 'span' ? 'auto' : '100%') : widthPct,
    maxWidth: '100%',
    fontFamily: resolved.fontFamily,
    fontWeight: weightOverride ?? resolved.fontWeight,
    fontSize: `${resolved.isSingleLine ? measuredSize : resolved.fontSize}px`,
    lineHeight: resolved.lineHeight,
    letterSpacing: `${resolved.letterSpacing}em`,
    fontStyle: italic ? 'italic' : 'normal',
    textTransform: uppercase ? 'uppercase' : 'none',
    fontVariantNumeric: tabularNums ? 'tabular-nums' : 'normal',
    textAlign: resolved.textAlign,
    whiteSpace: resolved.whiteSpace,
    color,
    overflowWrap: resolved.isSingleLine ? 'normal' : 'break-word',
    wordBreak: resolved.isSingleLine ? 'normal' : 'break-word',
    alignSelf:
      resolved.textAlign === 'left'
        ? 'flex-start'
        : resolved.textAlign === 'right'
          ? 'flex-end'
          : 'center',
  };

  if (as === 'h2') {
    return (
      <h2 ref={elRef as React.RefObject<HTMLHeadingElement>} style={style} className={className}>
        {resolved.text}
      </h2>
    );
  }
  if (as === 'span') {
    return (
      <span ref={elRef as React.RefObject<HTMLSpanElement>} style={style} className={className}>
        {resolved.text}
      </span>
    );
  }
  return (
    <p ref={elRef as React.RefObject<HTMLParagraphElement>} style={style} className={className}>
      {resolved.text}
    </p>
  );
}
