import {
  COLOR_PALETTES,
  ColorSettings,
  FONT_FAMILIES,
  FONT_WEIGHT_OPTIONS,
  FontFamilyId,
  FontWeightOption,
  TEXT_ALIGNMENT_OPTIONS,
  TextAlignment,
  TypographySettings,
} from '../data/design';
import { CardConfig } from '../data/greetings';
import { ElementTextLayout, TextElementKey } from '../data/textLayout';
import { TextLayoutEditor } from './TextLayoutEditor';

interface DesignPanelProps {
  config: CardConfig;
  selectedElement: TextElementKey;
  onSelectElement: (key: TextElementKey) => void;
  onUpdateElementLayout: (
    key: TextElementKey,
    patch: Partial<ElementTextLayout>,
  ) => void;
  onUpdateElementText: (key: TextElementKey, value: string) => void;
  onResetElementLayout: (key: TextElementKey) => void;
  typography: TypographySettings;
  colors: ColorSettings;
  paletteId: string;
  colorsCustomized: boolean;
  onChangeTypography: (patch: Partial<TypographySettings>) => void;
  onSelectPalette: (paletteId: string) => void;
  onChangeColor: (key: keyof ColorSettings, value: string) => void;
  onRestoreDefaultDesign: () => void;
}

interface SliderRowProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  displayValue: string;
  onChange: (value: number) => void;
}

function SliderRow({
  id,
  label,
  value,
  min,
  max,
  step = 1,
  displayValue,
  onChange,
}: SliderRowProps) {
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-2">
        <label htmlFor={id} className="text-xs font-medium text-navy-800">
          {label}
        </label>
        <span className="text-xs font-semibold text-navy-900 tabular-nums">
          {displayValue}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-2 w-full cursor-pointer appearance-none bg-cream-200 accent-navy-900"
      />
    </div>
  );
}

const COLOR_FIELDS: { key: keyof ColorSettings; label: string }[] = [
  { key: 'bg', label: 'Background' },
  { key: 'primary', label: 'Primary Text' },
  { key: 'secondary', label: 'Secondary Text' },
  { key: 'accent', label: 'Accent' },
];

export function DesignPanel({
  config,
  selectedElement,
  onSelectElement,
  onUpdateElementLayout,
  onUpdateElementText,
  onResetElementLayout,
  typography,
  colors,
  paletteId,
  colorsCustomized,
  onChangeTypography,
  onSelectPalette,
  onChangeColor,
  onRestoreDefaultDesign,
}: DesignPanelProps) {
  return (
    <div className="flex flex-col divide-y divide-cream-200">
      {/* Element Text Layout & Line Breaks */}
      <TextLayoutEditor
        config={config}
        selectedElement={selectedElement}
        onSelectElement={onSelectElement}
        onUpdateElementLayout={onUpdateElementLayout}
        onUpdateElementText={onUpdateElementText}
        onResetElementLayout={onResetElementLayout}
      />

      {/* Global Typography Controls */}
      <div className="py-7 space-y-5">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-sm font-semibold text-navy-900">
            Global Typography
          </span>
          <button
            type="button"
            onClick={onRestoreDefaultDesign}
            className="text-xs font-medium text-gold-600 underline underline-offset-4 transition-colors hover:text-navy-900 whitespace-nowrap shrink-0"
          >
            Restore default design
          </button>
        </div>

        {/* Font Family */}
        <div>
          <label
            htmlFor="font-family-select"
            className="mb-1.5 block text-xs font-medium text-navy-800"
          >
            Font Family
          </label>
          <select
            id="font-family-select"
            value={typography.fontFamily}
            onChange={(e) =>
              onChangeTypography({ fontFamily: e.target.value as FontFamilyId })
            }
            className="min-h-[44px] w-full border border-cream-200 bg-white px-3 py-2 text-sm text-navy-900 transition-colors hover:border-navy-700/50 focus:border-gold-500 focus:outline-none"
          >
            {FONT_FAMILIES.map((font) => (
              <option key={font.id} value={font.id}>
                {font.label} ({font.category})
              </option>
            ))}
          </select>
        </div>

        {/* Weight & Alignment */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <span className="mb-1.5 block text-xs font-medium text-navy-800">
              Font Weight
            </span>
            <div
              role="group"
              aria-label="Font weight"
              className="grid grid-cols-3 border border-cream-200 bg-white p-1"
            >
              {FONT_WEIGHT_OPTIONS.map((opt) => {
                const active = typography.fontWeight === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      onChangeTypography({
                        fontWeight: opt.id as FontWeightOption,
                      })
                    }
                    className={`min-h-[38px] px-2 text-xs font-medium transition-colors whitespace-nowrap ${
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

          <div>
            <span className="mb-1.5 block text-xs font-medium text-navy-800">
              Text Alignment
            </span>
            <div
              role="group"
              aria-label="Text alignment"
              className="grid grid-cols-3 border border-cream-200 bg-white p-1"
            >
              {TEXT_ALIGNMENT_OPTIONS.map((opt) => {
                const active = typography.textAlign === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      onChangeTypography({
                        textAlign: opt.id as TextAlignment,
                      })
                    }
                    className={`min-h-[38px] px-2 text-xs font-medium transition-colors whitespace-nowrap ${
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

        {/* Font Size & Tracking Sliders */}
        <div className="space-y-4 pt-1">
          <SliderRow
            id="size-headline"
            label="Main Greeting Size"
            value={typography.headlineSize}
            min={34}
            max={72}
            displayValue={`${typography.headlineSize} px`}
            onChange={(headlineSize) => onChangeTypography({ headlineSize })}
          />
          <SliderRow
            id="size-recipient"
            label="Recipient Name Size"
            value={typography.recipientSize}
            min={18}
            max={40}
            displayValue={`${typography.recipientSize} px`}
            onChange={(recipientSize) => onChangeTypography({ recipientSize })}
          />
          <SliderRow
            id="size-body"
            label="Message / Body Size"
            value={typography.bodySize}
            min={14}
            max={24}
            displayValue={`${typography.bodySize} px`}
            onChange={(bodySize) => onChangeTypography({ bodySize })}
          />
          <SliderRow
            id="size-footer"
            label="Footer Text Size"
            value={typography.footerSize}
            min={10}
            max={20}
            displayValue={`${typography.footerSize} px`}
            onChange={(footerSize) => onChangeTypography({ footerSize })}
          />
          <SliderRow
            id="letter-spacing"
            label="Letter Spacing"
            value={typography.letterSpacing}
            min={-0.04}
            max={0.14}
            step={0.005}
            displayValue={`${typography.letterSpacing >= 0 ? '+' : ''}${typography.letterSpacing.toFixed(3)} em`}
            onChange={(letterSpacing) => onChangeTypography({ letterSpacing })}
          />
          <SliderRow
            id="line-height"
            label="Line Spacing"
            value={typography.lineHeight}
            min={1.15}
            max={2.2}
            step={0.05}
            displayValue={typography.lineHeight.toFixed(2)}
            onChange={(lineHeight) => onChangeTypography({ lineHeight })}
          />
        </div>
      </div>

      {/* Curated Colour Library */}
      <div className="py-7 space-y-4">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-sm font-semibold text-navy-900">
            Colour Library
          </span>
          <span className="text-xs text-navy-800/60">10 curated pairings</span>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {COLOR_PALETTES.map((palette) => {
            const active = paletteId === palette.id && colorsCustomized;
            return (
              <button
                key={palette.id}
                type="button"
                aria-pressed={active}
                onClick={() => onSelectPalette(palette.id)}
                className={`flex min-h-[44px] items-center gap-3 border px-3 py-2 text-left transition-colors ${
                  active
                    ? 'border-gold-500 bg-white ring-1 ring-gold-500'
                    : 'border-cream-200 bg-white hover:border-navy-700'
                }`}
              >
                <span className="flex h-6 w-12 shrink-0 overflow-hidden border border-cream-200">
                  <span className="h-full flex-1" style={{ backgroundColor: palette.colors.bg }} />
                  <span className="h-full flex-1" style={{ backgroundColor: palette.colors.primary }} />
                  <span className="h-full flex-1" style={{ backgroundColor: palette.colors.secondary }} />
                  <span className="h-full flex-1" style={{ backgroundColor: palette.colors.accent }} />
                </span>
                <span className="truncate text-xs font-medium text-navy-900">
                  {palette.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Independent Colour Pickers */}
      <div className="py-7 space-y-4">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-sm font-semibold text-navy-900">
            Custom Colours
          </span>
          <span className="text-xs text-navy-800/60">
            Override individual roles
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {COLOR_FIELDS.map((field) => {
            const hexValue = colors[field.key];
            return (
              <label
                key={field.key}
                className="flex cursor-pointer flex-col border border-cream-200 bg-white p-2.5 transition-colors hover:border-navy-700"
              >
                <span className="mb-2 text-[11px] font-medium text-navy-800">
                  {field.label}
                </span>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={hexValue}
                    onChange={(e) => onChangeColor(field.key, e.target.value)}
                    aria-label={`${field.label} colour`}
                    className="h-7 w-7 shrink-0 cursor-pointer border border-cream-200 bg-transparent p-0"
                  />
                  <span className="font-mono text-[11px] uppercase text-navy-900 tabular-nums">
                    {hexValue}
                  </span>
                </div>
              </label>
            );
          })}
        </div>

        <p className="text-xs leading-relaxed text-navy-800/60">
          Colour customisations apply immediately across graphic and editorial templates. Full-bleed photographic templates retain calibrated scrims for legibility.
        </p>
      </div>
    </div>
  );
}
