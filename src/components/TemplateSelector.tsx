import { useState } from 'react';
import {
  CardConfig,
  TEMPLATE_CATEGORIES,
  TEMPLATES,
  TemplateCategory,
  TemplateId,
  getTemplateDefaultDesign,
} from '../data/greetings';
import { ScaledCard } from './ScaledCard';

interface TemplateSelectorProps {
  config: CardConfig;
  onSelect: (templateId: TemplateId) => void;
}

export function TemplateSelector({ config, onSelect }: TemplateSelectorProps) {
  const [filter, setFilter] = useState<TemplateCategory>('all');

  const visibleTemplates =
    filter === 'all'
      ? TEMPLATES
      : TEMPLATES.filter((t) => t.category === filter);

  return (
    <div id="templates" className="flex flex-col">
      {/* Category Filter Bar */}
      <div
        role="group"
        aria-label="Filter card templates"
        className="mb-5 flex flex-wrap gap-1.5"
      >
        {TEMPLATE_CATEGORIES.map((cat) => {
          const active = filter === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(cat.id)}
              className={`min-h-[38px] border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                active
                  ? 'border-navy-900 bg-navy-900 text-white'
                  : 'border-cream-200 bg-white text-navy-800 hover:border-navy-700 hover:text-navy-900'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Scrollable 2-column Template Gallery */}
      <div className="grid grid-cols-2 gap-4 sm:gap-5 max-h-[680px] overflow-y-auto pr-1">
        {visibleTemplates.map((template) => {
          const selected = config.templateId === template.id;
          const nativeDesign = getTemplateDefaultDesign(template.id);
          const thumbConfig: CardConfig = {
            ...config,
            templateId: template.id,
            paletteId: config.colorsCustomized
              ? config.paletteId
              : nativeDesign.paletteId,
            colors: config.colorsCustomized
              ? config.colors
              : nativeDesign.colors,
            typography: config.typographyCustomized
              ? config.typography
              : nativeDesign.typography,
          };

          return (
            <button
              key={template.id}
              type="button"
              onClick={() => onSelect(template.id)}
              aria-pressed={selected}
              className="group text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
            >
              <div
                className={`border transition-colors duration-150 ${
                  selected
                    ? 'border-gold-500 ring-1 ring-gold-500'
                    : 'border-cream-200 group-hover:border-navy-700'
                }`}
              >
                <ScaledCard config={thumbConfig} />
              </div>

              <div className="mt-2 flex items-baseline justify-between gap-2">
                <span className="truncate text-xs font-semibold tracking-tight text-navy-900 sm:text-sm">
                  {template.name}
                </span>
                {selected && (
                  <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-gold-600 whitespace-nowrap shrink-0">
                    Active
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-[11px] leading-snug text-navy-800/65">
                {template.description}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
