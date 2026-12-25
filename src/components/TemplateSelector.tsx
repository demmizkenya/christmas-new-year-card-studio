import { CardConfig, TEMPLATES, TemplateId } from '../data/greetings';
import { ScaledCard } from './ScaledCard';

interface TemplateSelectorProps {
  config: CardConfig;
  onSelect: (templateId: TemplateId) => void;
}

export function TemplateSelector({ config, onSelect }: TemplateSelectorProps) {
  return (
    <div id="templates" className="grid grid-cols-2 gap-4 sm:gap-5">
      {TEMPLATES.map((template) => {
        const selected = config.templateId === template.id;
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
              <ScaledCard
                config={{
                  ...config,
                  templateId: template.id,
                }}
              />
            </div>

            <div className="mt-2.5 flex items-baseline justify-between gap-2">
              <span className="text-sm font-semibold tracking-tight text-navy-900">
                {template.name}
              </span>
              {selected && (
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gold-600 whitespace-nowrap shrink-0">
                  Active
                </span>
              )}
            </div>
            <p className="mt-0.5 text-xs leading-snug text-navy-800/70">
              {template.description}
            </p>
          </button>
        );
      })}
    </div>
  );
}
