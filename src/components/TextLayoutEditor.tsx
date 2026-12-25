import {
  FONT_FAMILIES,
  FontFamilyId,
  TEXT_ALIGNMENT_OPTIONS,
  TextAlignment,
} from '../data/design';
import {
  CardConfig,
  getActiveGreeting,
  getCategoryLabel,
  getRecipientSalutation,
  getSeasonYear,
} from '../data/greetings';
import {
  ElementTextLayout,
  TEXT_ELEMENTS,
  TextElementKey,
  TextWrapMode,
  WRAP_MODE_OPTIONS,
  applyWrapModeToText,
  getElementLayout,
  getTextElementMeta,
} from '../data/textLayout';

interface TextLayoutEditorProps {
  config: CardConfig;
  selectedElement: TextElementKey;
  onSelectElement: (key: TextElementKey) => void;
  onUpdateElementLayout: (
    key: TextElementKey,
    patch: Partial<ElementTextLayout>,
  ) => void;
  onUpdateElementText: (key: TextElementKey, value: string) => void;
  onResetElementLayout: (key: TextElementKey) => void;
}

function getEffectiveElementText(
  config: CardConfig,
  key: TextElementKey,
): string {
  const greeting = getActiveGreeting(config);
  const layouts = config.textLayouts ?? {};
  const year = getSeasonYear(config.occasion);
  const seasonMonth = config.occasion === 'christmas' ? 'December' : 'January';
  const categoryLabel = getCategoryLabel(config.category);

  switch (key) {
    case 'kicker':
      return layouts.kicker?.textOverride ?? greeting.kicker;
    case 'headline':
      return layouts.headline?.textOverride ?? greeting.headline;
    case 'recipient':
      return (
        layouts.recipient?.textOverride ??
        getRecipientSalutation(config.recipientName, config.category)
      );
    case 'body':
      return greeting.body;
    case 'closing':
      return layouts.closing?.textOverride ?? greeting.closing;
    case 'sender':
      return config.senderName;
    case 'footer':
      return (
        layouts.footer?.textOverride ??
        `${seasonMonth} ${year} · For ${categoryLabel}`
      );
  }
}

export function TextLayoutEditor({
  config,
  selectedElement,
  onSelectElement,
  onUpdateElementLayout,
  onUpdateElementText,
  onResetElementLayout,
}: TextLayoutEditorProps) {
  const meta = getTextElementMeta(selectedElement);
  const layout = getElementLayout(config.textLayouts, selectedElement);
  const currentText = getEffectiveElementText(config, selectedElement);
  const hasLineBreaks = /\r?\n/.test(currentText);

  const hasCustomOverrides =
    layout.wrapMode !== meta.defaultWrapMode ||
    layout.containerWidthPct !== 100 ||
    layout.fontSizeOverride !== null ||
    layout.fontFamilyOverride !== null ||
    layout.letterSpacingOverride !== null ||
    layout.lineHeightOverride !== null ||
    layout.textAlignOverride !== null ||
    layout.textOverride !== null;

  const handleModeChange = (mode: TextWrapMode) => {
    const patch: Partial<ElementTextLayout> = { wrapMode: mode };
    onUpdateElementLayout(selectedElement, patch);

    if (mode === 'single' && hasLineBreaks) {
      const joined = applyWrapModeToText(currentText, 'single');
      onUpdateElementText(selectedElement, joined);
    }
  };

  const handleJoinLines = () => {
    const joined = applyWrapModeToText(currentText, 'single');
    onUpdateElementText(selectedElement, joined);
    onUpdateElementLayout(selectedElement, { wrapMode: 'single' });
  };

  const handleBreakAfterWords = () => {
    const single = applyWrapModeToText(currentText, 'single');
    const words = single.split(' ').filter(Boolean);
    if (words.length < 2) return;
    const midpoint = Math.ceil(words.length / 2);
    const broken = `${words.slice(0, midpoint).join(' ')}\n${words.slice(midpoint).join(' ')}`;
    onUpdateElementText(selectedElement, broken);
    onUpdateElementLayout(selectedElement, { wrapMode: 'multi' });
  };

  const baseSizeFallback = (() => {
    switch (selectedElement) {
      case 'headline':
        return config.typography.headlineSize;
      case 'recipient':
        return config.typography.recipientSize;
      case 'body':
        return config.typography.bodySize;
      case 'closing':
        return Math.min(22, config.typography.footerSize + 4);
      case 'sender':
        return Math.min(28, Math.round(config.typography.footerSize * 1.48));
      case 'kicker':
        return 11;
      case 'footer':
        return config.typography.footerSize;
    }
  })();

  const displayedSize = layout.fontSizeOverride ?? baseSizeFallback;
  const displayedTracking =
    layout.letterSpacingOverride ?? config.typography.letterSpacing;
  const displayedLineHeight =
    layout.lineHeightOverride ??
    (selectedElement === 'body' ? config.typography.lineHeight : 1.3);

  return (
    <div className="pb-7 space-y-5">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-sm font-semibold text-navy-900">
          Text Layout &amp; Line Breaks
        </span>
        {hasCustomOverrides && (
          <button
            type="button"
            onClick={() => onResetElementLayout(selectedElement)}
            className="text-xs font-medium text-gold-600 underline underline-offset-4 transition-colors hover:text-navy-900 whitespace-nowrap shrink-0"
          >
            Reset element
          </button>
        )}
      </div>

      {/* Element Selector */}
      <div
        role="group"
        aria-label="Choose text element to customize"
        className="flex flex-wrap gap-1.5"
      >
        {TEXT_ELEMENTS.map((el) => {
          const active = selectedElement === el.key;
          return (
            <button
              key={el.key}
              type="button"
              aria-pressed={active}
              onClick={() => onSelectElement(el.key)}
              className={`min-h-[38px] border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                active
                  ? 'border-navy-900 bg-navy-900 text-white'
                  : 'border-cream-200 bg-white text-navy-800 hover:border-navy-700'
              }`}
            >
              {el.label}
            </button>
          );
        })}
      </div>

      {/* Line Wrapping Mode */}
      <div>
        <div className="mb-1.5 flex items-baseline justify-between gap-2">
          <span className="text-xs font-medium text-navy-800">
            Line Layout Mode
          </span>
          <span className="text-[11px] text-navy-800/60">
            {layout.wrapMode === 'single'
              ? 'Never splits onto two lines'
              : layout.wrapMode === 'multi'
                ? 'Preserves your Enter line breaks'
                : 'Wraps automatically'}
          </span>
        </div>
        <div
          role="group"
          aria-label="Line layout mode"
          className="grid grid-cols-3 border border-cream-200 bg-white p-1"
        >
          {WRAP_MODE_OPTIONS.map((opt) => {
            const active = layout.wrapMode === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => handleModeChange(opt.id)}
                className={`min-h-[40px] px-2 text-xs font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-navy-900 text-white'
                    : 'text-navy-800 hover:bg-cream-50'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Text Content & Manual Line Break Controls */}
      <div>
        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="element-text-input"
            className="text-xs font-medium text-navy-800"
          >
            {meta.label} Text
          </label>
          <div className="flex items-center gap-3">
            {hasLineBreaks && (
              <button
                type="button"
                onClick={handleJoinLines}
                className="text-[11px] font-medium text-gold-600 underline underline-offset-4 hover:text-navy-900 whitespace-nowrap"
              >
                Join to 1 line
              </button>
            )}
            {meta.multilineInput &&
              currentText.trim().split(/\s+/).length >= 2 && (
                <button
                  type="button"
                  onClick={handleBreakAfterWords}
                  className="text-[11px] font-medium text-navy-800/75 underline underline-offset-4 hover:text-navy-900 whitespace-nowrap"
                >
                  Split into 2 lines
                </button>
              )}
          </div>
        </div>

        {meta.multilineInput ? (
          <textarea
            id="element-text-input"
            rows={selectedElement === 'body' ? 4 : 2}
            value={currentText}
            onChange={(e) => onUpdateElementText(selectedElement, e.target.value)}
            maxLength={selectedElement === 'body' ? 280 : 80}
            className="w-full resize-none border border-cream-200 bg-white px-3 py-2.5 text-sm leading-relaxed text-navy-900 transition-colors hover:border-navy-700/50 focus:border-gold-500 focus:outline-none"
          />
        ) : (
          <input
            id="element-text-input"
            type="text"
            value={currentText}
            onChange={(e) => onUpdateElementText(selectedElement, e.target.value)}
            maxLength={80}
            className="min-h-[44px] w-full border border-cream-200 bg-white px-3 py-2 text-sm text-navy-900 transition-colors hover:border-navy-700/50 focus:border-gold-500 focus:outline-none"
          />
        )}
        <p className="mt-1 text-[11px] text-navy-800/60">{meta.helperText}</p>
      </div>

      {/* Container Width & Alignment */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <div className="mb-1.5 flex items-baseline justify-between gap-2">
            <label
              htmlFor="el-width-slider"
              className="text-xs font-medium text-navy-800"
            >
              Container Width
            </label>
            <span className="text-xs font-semibold text-navy-900 tabular-nums">
              {layout.containerWidthPct}%
            </span>
          </div>
          <input
            id="el-width-slider"
            type="range"
            min={50}
            max={100}
            step={2}
            value={layout.containerWidthPct}
            onChange={(e) =>
              onUpdateElementLayout(selectedElement, {
                containerWidthPct: Number(e.target.value),
              })
            }
            className="h-2 w-full cursor-pointer appearance-none bg-cream-200 accent-navy-900"
          />
        </div>

        <div>
          <span className="mb-1.5 block text-xs font-medium text-navy-800">
            Alignment
          </span>
          <div
            role="group"
            aria-label="Element text alignment"
            className="grid grid-cols-4 border border-cream-200 bg-white p-1"
          >
            <button
              type="button"
              aria-pressed={layout.textAlignOverride === null}
              onClick={() =>
                onUpdateElementLayout(selectedElement, {
                  textAlignOverride: null,
                })
              }
              className={`min-h-[34px] px-1 text-[11px] font-medium transition-colors whitespace-nowrap ${
                layout.textAlignOverride === null
                  ? 'bg-navy-900 text-white'
                  : 'text-navy-800 hover:bg-cream-50'
              }`}
            >
              Auto
            </button>
            {TEXT_ALIGNMENT_OPTIONS.map((opt) => {
              const active = layout.textAlignOverride === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() =>
                    onUpdateElementLayout(selectedElement, {
                      textAlignOverride: opt.id as TextAlignment,
                    })
                  }
                  className={`min-h-[34px] px-1 text-[11px] font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-navy-900 text-white'
                      : 'text-navy-800 hover:bg-cream-50'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Per-Element Font Family */}
      <div>
        <label
          htmlFor="el-font-select"
          className="mb-1.5 block text-xs font-medium text-navy-800"
        >
          {meta.label} Font Family
        </label>
        <select
          id="el-font-select"
          value={layout.fontFamilyOverride ?? ''}
          onChange={(e) =>
            onUpdateElementLayout(selectedElement, {
              fontFamilyOverride: e.target.value
                ? (e.target.value as FontFamilyId)
                : null,
            })
          }
          className="min-h-[42px] w-full border border-cream-200 bg-white px-3 py-2 text-xs text-navy-900 transition-colors hover:border-navy-700/50 focus:border-gold-500 focus:outline-none"
        >
          <option value="">Use card font family (default)</option>
          {FONT_FAMILIES.map((font) => (
            <option key={font.id} value={font.id}>
              {font.label} ({font.category})
            </option>
          ))}
        </select>
      </div>

      {/* Per-Element Size, Letter Spacing & Line Spacing */}
      <div className="space-y-4">
        <div>
          <div className="mb-1.5 flex items-baseline justify-between gap-2">
            <label
              htmlFor="el-size-slider"
              className="text-xs font-medium text-navy-800"
            >
              Font Size
            </label>
            <div className="flex items-center gap-2">
              {layout.fontSizeOverride !== null && (
                <button
                  type="button"
                  onClick={() =>
                    onUpdateElementLayout(selectedElement, {
                      fontSizeOverride: null,
                    })
                  }
                  className="text-[11px] text-gold-600 underline underline-offset-2"
                >
                  Auto
                </button>
              )}
              <span className="text-xs font-semibold text-navy-900 tabular-nums">
                {displayedSize} px
              </span>
            </div>
          </div>
          <input
            id="el-size-slider"
            type="range"
            min={meta.minFontSize}
            max={meta.maxFontSize}
            step={1}
            value={displayedSize}
            onChange={(e) =>
              onUpdateElementLayout(selectedElement, {
                fontSizeOverride: Number(e.target.value),
              })
            }
            className="h-2 w-full cursor-pointer appearance-none bg-cream-200 accent-navy-900"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <div className="mb-1.5 flex items-baseline justify-between gap-2">
              <label
                htmlFor="el-tracking-slider"
                className="text-xs font-medium text-navy-800"
              >
                Letter Spacing
              </label>
              <span className="text-xs font-semibold text-navy-900 tabular-nums">
                {displayedTracking >= 0 ? '+' : ''}
                {displayedTracking.toFixed(2)} em
              </span>
            </div>
            <input
              id="el-tracking-slider"
              type="range"
              min={-0.04}
              max={0.28}
              step={0.01}
              value={displayedTracking}
              onChange={(e) =>
                onUpdateElementLayout(selectedElement, {
                  letterSpacingOverride: Number(e.target.value),
                })
              }
              className="h-2 w-full cursor-pointer appearance-none bg-cream-200 accent-navy-900"
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-baseline justify-between gap-2">
              <label
                htmlFor="el-lineheight-slider"
                className="text-xs font-medium text-navy-800"
              >
                Line Spacing
              </label>
              <span className="text-xs font-semibold text-navy-900 tabular-nums">
                {displayedLineHeight.toFixed(2)}
              </span>
            </div>
            <input
              id="el-lineheight-slider"
              type="range"
              min={0.95}
              max={2.2}
              step={0.05}
              value={displayedLineHeight}
              onChange={(e) =>
                onUpdateElementLayout(selectedElement, {
                  lineHeightOverride: Number(e.target.value),
                })
              }
              className="h-2 w-full cursor-pointer appearance-none bg-cream-200 accent-navy-900"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
