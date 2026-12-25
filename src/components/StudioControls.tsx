import { ColorSettings, TypographySettings } from '../data/design';
import {
  CardConfig,
  GREETINGS,
  OCCASIONS,
  Occasion,
  RECIPIENT_CATEGORIES,
  RecipientCategory,
  TemplateId,
  getActiveGreeting,
} from '../data/greetings';
import { ElementTextLayout, TextElementKey } from '../data/textLayout';
import { DesignPanel } from './DesignPanel';
import { TemplateSelector } from './TemplateSelector';

export type StudioTab = 'content' | 'templates' | 'design';

interface StudioControlsProps {
  config: CardConfig;
  activeTab: StudioTab;
  selectedElement: TextElementKey;
  onSelectElement: (key: TextElementKey) => void;
  onUpdateElementLayout: (
    key: TextElementKey,
    patch: Partial<ElementTextLayout>,
  ) => void;
  onUpdateElementText: (key: TextElementKey, value: string) => void;
  onResetElementLayout: (key: TextElementKey) => void;
  onChangeTab: (tab: StudioTab) => void;
  onChangeOccasion: (occasion: Occasion) => void;
  onChangeCategory: (category: RecipientCategory) => void;
  onChangeRecipientName: (name: string) => void;
  onChangeSenderName: (name: string) => void;
  onChangeCustomMessage: (message: string) => void;
  onCycleMessage: () => void;
  onSelectTemplate: (templateId: TemplateId) => void;
  onChangeTypography: (patch: Partial<TypographySettings>) => void;
  onSelectPalette: (paletteId: string) => void;
  onChangeColor: (key: keyof ColorSettings, value: string) => void;
  onRestoreDefaultDesign: () => void;
  onGenerate: () => void;
  onReset: () => void;
}

const STUDIO_TABS: { id: StudioTab; label: string }[] = [
  { id: 'content', label: 'Content' },
  { id: 'templates', label: 'Templates (16)' },
  { id: 'design', label: 'Design' },
];

export function StudioControls({
  config,
  activeTab,
  selectedElement,
  onSelectElement,
  onUpdateElementLayout,
  onUpdateElementText,
  onResetElementLayout,
  onChangeTab,
  onChangeOccasion,
  onChangeCategory,
  onChangeRecipientName,
  onChangeSenderName,
  onChangeCustomMessage,
  onCycleMessage,
  onSelectTemplate,
  onChangeTypography,
  onSelectPalette,
  onChangeColor,
  onRestoreDefaultDesign,
  onGenerate,
  onReset,
}: StudioControlsProps) {
  const activeGreeting = getActiveGreeting(config);
  const presetCount = GREETINGS[config.occasion][config.category].length;
  const displayMessage =
    config.customMessage !== null ? config.customMessage : activeGreeting.body;

  return (
    <form
      id="customize"
      onSubmit={(e) => {
        e.preventDefault();
        onGenerate();
      }}
      className="flex flex-col"
      noValidate
    >
      {/* Architectural 3-Tab Switcher */}
      <div
        role="tablist"
        aria-label="Customization sections"
        className="mb-7 grid grid-cols-3 border border-cream-200 bg-white p-1"
      >
        {STUDIO_TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChangeTab(tab.id)}
              className={`min-h-[44px] px-2 py-2 text-xs font-medium transition-colors whitespace-nowrap sm:text-[13px] ${
                active
                  ? 'bg-navy-900 text-white'
                  : 'text-navy-800 hover:bg-cream-50 hover:text-navy-900'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab 1: Content */}
      {activeTab === 'content' && (
        <div className="flex flex-col divide-y divide-cream-200">
          <div className="pb-7">
            <div className="mb-3 flex items-baseline justify-between gap-2">
              <span className="text-sm font-semibold text-navy-900">
                01. Occasion
              </span>
              <span className="text-xs text-navy-800/60">
                Christmas or New Year
              </span>
            </div>
            <div
              role="group"
              aria-label="Select occasion"
              className="grid grid-cols-2 border border-cream-200 bg-white p-1"
            >
              {OCCASIONS.map((item) => {
                const active = config.occasion === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onChangeOccasion(item.id)}
                    className={`min-h-[44px] px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-navy-900 text-white'
                        : 'bg-transparent text-navy-800 hover:bg-cream-50 hover:text-navy-900'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="py-7">
            <div className="mb-3 flex items-baseline justify-between gap-2">
              <span className="text-sm font-semibold text-navy-900">
                02. Recipient
              </span>
              <span className="text-xs text-navy-800/60">
                Adjusts tone and greeting presets
              </span>
            </div>
            <div
              role="group"
              aria-label="Select recipient category"
              className="grid grid-cols-2 gap-2.5 sm:grid-cols-4"
            >
              {RECIPIENT_CATEGORIES.map((item) => {
                const active = config.category === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onChangeCategory(item.id)}
                    className={`min-h-[44px] border px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                      active
                        ? 'border-navy-900 bg-navy-900 text-white'
                        : 'border-cream-200 bg-white text-navy-800 hover:border-navy-700 hover:text-navy-900'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-5 py-7">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-sm font-semibold text-navy-900">
                03. Message Details
              </span>
              <button
                type="button"
                onClick={() => {
                  onSelectElement('recipient');
                  onChangeTab('design');
                }}
                className="text-xs font-medium text-gold-600 underline underline-offset-4 transition-colors hover:text-navy-900 whitespace-nowrap shrink-0"
              >
                Adjust line breaks
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="recipient-name"
                  className="mb-1.5 block text-xs font-medium text-navy-800"
                >
                  Recipient Name
                </label>
                <input
                  id="recipient-name"
                  type="text"
                  value={config.recipientName}
                  onChange={(e) => onChangeRecipientName(e.target.value)}
                  placeholder="e.g. Samuel Ochieng"
                  maxLength={42}
                  autoComplete="off"
                  className="min-h-[46px] w-full border border-cream-200 bg-white px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-navy-800/40 transition-colors hover:border-navy-700/50 focus:border-gold-500 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="sender-name"
                  className="mb-1.5 block text-xs font-medium text-navy-800"
                >
                  From (Optional)
                </label>
                <input
                  id="sender-name"
                  type="text"
                  value={config.senderName}
                  onChange={(e) => onChangeSenderName(e.target.value)}
                  placeholder="e.g. Grace Kamau"
                  maxLength={42}
                  autoComplete="off"
                  className="min-h-[46px] w-full border border-cream-200 bg-white px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-navy-800/40 transition-colors hover:border-navy-700/50 focus:border-gold-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <label
                  htmlFor="greeting-message"
                  className="text-xs font-medium text-navy-800"
                >
                  Personal Greeting
                </label>
                <button
                  type="button"
                  onClick={onCycleMessage}
                  className="min-h-[32px] text-xs font-medium text-gold-600 underline underline-offset-4 transition-colors hover:text-navy-900 whitespace-nowrap shrink-0 tabular-nums"
                >
                  Next preset ({(config.messageIndex % presetCount) + 1}/
                  {presetCount})
                </button>
              </div>
              <textarea
                id="greeting-message"
                rows={4}
                value={displayMessage}
                onChange={(e) => onChangeCustomMessage(e.target.value)}
                maxLength={280}
                className="w-full resize-none border border-cream-200 bg-white px-3.5 py-3 text-sm leading-relaxed text-navy-900 transition-colors hover:border-navy-700/50 focus:border-gold-500 focus:outline-none"
              />
              <div className="mt-1 flex items-center justify-between text-xs text-navy-800/55 tabular-nums">
                <span>Write your own note or cycle curated messages.</span>
                <span>{displayMessage.length}/280</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Templates (16 designs) */}
      {activeTab === 'templates' && (
        <div className="pb-7">
          <div className="mb-4 flex items-baseline justify-between gap-2">
            <span className="text-sm font-semibold text-navy-900">
              Card Template Collection
            </span>
            <span className="text-xs text-navy-800/60">
              Message &amp; recipient preserved
            </span>
          </div>
          <TemplateSelector config={config} onSelect={onSelectTemplate} />
        </div>
      )}

      {/* Tab 3: Typography & Colour */}
      {activeTab === 'design' && (
        <DesignPanel
          config={config}
          selectedElement={selectedElement}
          onSelectElement={onSelectElement}
          onUpdateElementLayout={onUpdateElementLayout}
          onUpdateElementText={onUpdateElementText}
          onResetElementLayout={onResetElementLayout}
          typography={config.typography}
          colors={config.colors}
          paletteId={config.paletteId}
          colorsCustomized={config.colorsCustomized}
          onChangeTypography={onChangeTypography}
          onSelectPalette={onSelectPalette}
          onChangeColor={onChangeColor}
          onRestoreDefaultDesign={onRestoreDefaultDesign}
        />
      )}

      {/* Persistent Form Actions */}
      <div className="flex flex-col gap-3 border-t border-cream-200 pt-6 sm:flex-row">
        <button
          type="submit"
          className="flex min-h-[48px] flex-1 items-center justify-center bg-navy-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-navy-800 active:bg-navy-950 whitespace-nowrap"
        >
          Generate Card
        </button>

        <button
          type="button"
          onClick={onReset}
          className="flex min-h-[48px] items-center justify-center border border-cream-200 bg-white px-6 py-3 text-sm font-medium text-navy-800 transition-colors hover:border-navy-900 hover:text-navy-900 whitespace-nowrap shrink-0"
        >
          Reset
        </button>
      </div>
    </form>
  );
}
