import { CardConfig, TEMPLATES, getEditionLabel } from '../data/greetings';
import { EXPORT_HEIGHT, EXPORT_PIXEL_RATIO, EXPORT_WIDTH } from '../lib/cardExport';
import { ScaledCard } from './ScaledCard';

export type FeedbackState = {
  type: 'download' | 'share' | 'generate' | 'error';
  text: string;
} | null;

interface CardPreviewProps {
  config: CardConfig;
  generationTick: number;
  isDownloading: boolean;
  feedback: FeedbackState;
  onDownload: () => void;
  onShareWhatsApp: () => void;
  onReset: () => void;
}

export function CardPreview({
  config,
  generationTick,
  isDownloading,
  feedback,
  onDownload,
  onShareWhatsApp,
  onReset,
}: CardPreviewProps) {
  const template = TEMPLATES.find((t) => t.id === config.templateId) ?? TEMPLATES[0];
  const editionLabel = getEditionLabel(config.occasion);
  const exportWidthPx = EXPORT_WIDTH * EXPORT_PIXEL_RATIO;
  const exportHeightPx = EXPORT_HEIGHT * EXPORT_PIXEL_RATIO;

  return (
    <section
      id="preview"
      aria-label="Live card preview"
      className="flex flex-col"
    >
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-serif text-2xl font-medium text-navy-900">
          Live Preview
        </h2>
        <div className="flex items-center gap-2 text-xs text-navy-800/70 tabular-nums">
          <span>{template.name}</span>
          <span aria-hidden="true">·</span>
          <span>{editionLabel}</span>
          <span aria-hidden="true">·</span>
          <span>
            {exportWidthPx} × {exportHeightPx} px
          </span>
        </div>
      </div>

      {/* Crisp Gallery Frame */}
      <div className="border border-cream-200 bg-white p-4 sm:p-6">
        <div
          key={generationTick}
          className="mx-auto w-full max-w-[460px] border border-cream-200 shadow-[0_14px_32px_-20px_rgba(14,29,52,0.28)]"
        >
          <ScaledCard config={config} />
        </div>
      </div>

      {/* Export & Share Actions */}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={onDownload}
          disabled={isDownloading}
          className="flex min-h-[48px] w-full items-center justify-center bg-navy-900 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-navy-800 active:bg-navy-950 disabled:cursor-not-allowed disabled:opacity-65 whitespace-nowrap"
        >
          {isDownloading ? 'Exporting PNG...' : 'Download High-Res PNG'}
        </button>

        <button
          type="button"
          onClick={onShareWhatsApp}
          className="flex min-h-[48px] w-full items-center justify-center border border-navy-900 bg-white px-5 py-3 text-sm font-medium text-navy-900 transition-colors hover:bg-cream-50 active:bg-cream-100 whitespace-nowrap"
        >
          Share via WhatsApp
        </button>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <p
          role="status"
          aria-live="polite"
          className={`text-xs leading-relaxed ${
            feedback?.type === 'error'
              ? 'font-medium text-red-700'
              : feedback
                ? 'font-medium text-navy-900'
                : 'text-navy-800/65'
          }`}
        >
          {feedback
            ? feedback.text
            : 'Exports as a 1200 × 1500 px PNG preserving exact layout and typography.'}
        </p>

        <button
          type="button"
          onClick={onReset}
          className="min-h-[44px] px-1 text-xs font-medium text-navy-800/75 underline underline-offset-4 transition-colors hover:text-navy-900 whitespace-nowrap shrink-0"
        >
          Reset all
        </button>
      </div>
    </section>
  );
}
