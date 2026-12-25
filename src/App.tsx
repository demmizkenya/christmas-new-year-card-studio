import { useCallback, useEffect, useRef, useState } from 'react';
import {
  CardConfig,
  DEFAULT_CONFIG,
  GREETINGS,
  Occasion,
  RecipientCategory,
  TemplateId,
} from './data/greetings';
import {
  exportCardNodeToPng,
  openWhatsAppShare,
  waitForCardFonts,
} from './lib/cardExport';
import { GreetingCard } from './components/GreetingCard';
import { StudioControls } from './components/StudioControls';
import { CardPreview, FeedbackState } from './components/CardPreview';

export default function App() {
  const [config, setConfig] = useState<CardConfig>(DEFAULT_CONFIG);
  const [generationTick, setGenerationTick] = useState(0);
  const [isDownloading, setIsDownloading] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackState>(null);

  // Offscreen unscaled 600x750 DOM node used by html-to-image for exact 1200x1500 PNG output
  const exportNodeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    void waitForCardFonts();
  }, []);

  const handleChangeOccasion = useCallback((occasion: Occasion) => {
    setConfig((prev) => ({
      ...prev,
      occasion,
      messageIndex: 0,
      customMessage: null,
    }));
    setFeedback(null);
  }, []);

  const handleChangeCategory = useCallback((category: RecipientCategory) => {
    setConfig((prev) => ({
      ...prev,
      category,
      messageIndex: 0,
      customMessage: null,
    }));
    setFeedback(null);
  }, []);

  const handleChangeRecipientName = useCallback((recipientName: string) => {
    setConfig((prev) => ({ ...prev, recipientName }));
    setFeedback(null);
  }, []);

  const handleChangeSenderName = useCallback((senderName: string) => {
    setConfig((prev) => ({ ...prev, senderName }));
    setFeedback(null);
  }, []);

  const handleChangeCustomMessage = useCallback((customMessage: string) => {
    setConfig((prev) => ({ ...prev, customMessage }));
    setFeedback(null);
  }, []);

  const handleCycleMessage = useCallback(() => {
    setConfig((prev) => {
      const options = GREETINGS[prev.occasion][prev.category];
      return {
        ...prev,
        messageIndex: (prev.messageIndex + 1) % options.length,
        customMessage: null,
      };
    });
    setFeedback(null);
  }, []);

  const handleSelectTemplate = useCallback((templateId: TemplateId) => {
    setConfig((prev) => ({ ...prev, templateId }));
    setFeedback(null);
  }, []);

  const handleGenerate = useCallback(() => {
    setGenerationTick((prev) => prev + 1);
    setFeedback({
      type: 'generate',
      text: 'Card generated. Ready to download as PNG or share via WhatsApp.',
    });

    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      document
        .getElementById('preview')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleReset = useCallback(() => {
    setConfig(DEFAULT_CONFIG);
    setGenerationTick((prev) => prev + 1);
    setFeedback({
      type: 'generate',
      text: 'All fields restored to default configuration.',
    });
  }, []);

  const handleDownload = useCallback(async () => {
    const node = exportNodeRef.current;
    if (!node) return;

    setIsDownloading(true);
    try {
      const filename = await exportCardNodeToPng(node, config);
      setFeedback({
        type: 'download',
        text: `Downloaded ${filename} (1200 × 1500 px).`,
      });
    } catch {
      setFeedback({
        type: 'error',
        text: 'Export could not be completed. Please try again.',
      });
    } finally {
      setIsDownloading(false);
    }
  }, [config]);

  const handleShareWhatsApp = useCallback(() => {
    openWhatsAppShare(config);
    setFeedback({
      type: 'share',
      text: 'WhatsApp opened with your greeting message. Attach your downloaded PNG to share the card image.',
    });
  }, [config]);

  return (
    <div className="flex min-h-screen flex-col bg-cream-50 text-navy-900">
      {/* Clean Solid White 3-Zone Header */}
      <header className="sticky top-0 z-30 border-b border-cream-200 bg-white">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="font-serif text-xl font-semibold tracking-tight text-navy-900 whitespace-nowrap shrink-0"
          >
            <span className="sm:hidden">Card Studio</span>
            <span className="hidden sm:inline">
              Christmas &amp; New Year Card Studio
            </span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 text-sm font-medium text-navy-800 md:flex"
          >
            <a
              href="#customize"
              className="transition-colors hover:text-navy-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Customize
            </a>
            <a
              href="#templates"
              className="transition-colors hover:text-navy-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Templates
            </a>
            <a
              href="#preview"
              className="transition-colors hover:text-navy-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Preview
            </a>
          </nav>

          <button
            type="button"
            onClick={handleDownload}
            disabled={isDownloading}
            className="min-h-[40px] bg-navy-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-navy-800 active:bg-navy-950 disabled:cursor-not-allowed disabled:opacity-65 whitespace-nowrap shrink-0"
          >
            {isDownloading ? 'Exporting...' : 'Download PNG'}
          </button>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Disciplined Editorial Intro */}
        <div className="border-b border-cream-200 bg-white">
          <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
            <h1 className="max-w-2xl font-serif text-[clamp(2.1rem,3.5vw,3rem)] font-medium leading-[1.08] tracking-tight text-navy-900">
              Editorial Greeting Cards for the Season
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-navy-800/75 sm:text-[15px]">
              Choose an occasion and recipient, personalize your message, select one of four print-inspired templates, and export a high-resolution PNG or share via WhatsApp.
            </p>
          </div>
        </div>

        {/* Two-Column Studio Workspace */}
        <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <StudioControls
                config={config}
                onChangeOccasion={handleChangeOccasion}
                onChangeCategory={handleChangeCategory}
                onChangeRecipientName={handleChangeRecipientName}
                onChangeSenderName={handleChangeSenderName}
                onChangeCustomMessage={handleChangeCustomMessage}
                onCycleMessage={handleCycleMessage}
                onSelectTemplate={handleSelectTemplate}
                onGenerate={handleGenerate}
                onReset={handleReset}
              />
            </div>

            <div className="lg:col-span-6 lg:sticky lg:top-24">
              <CardPreview
                config={config}
                generationTick={generationTick}
                isDownloading={isDownloading}
                feedback={feedback}
                onDownload={handleDownload}
                onShareWhatsApp={handleShareWhatsApp}
                onReset={handleReset}
              />
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-cream-200 bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-2 px-4 py-6 text-xs text-navy-800/65 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <span className="font-serif text-sm font-medium text-navy-900">
            Christmas &amp; New Year Card Studio
          </span>
          <span>
            Generated privately in your browser. No account or database required.
          </span>
        </div>
      </footer>

      {/* Offscreen native 600x750 render surface for html-to-image 1200x1500 PNG export */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-[-10000px] overflow-hidden"
      >
        <GreetingCard ref={exportNodeRef} config={config} />
      </div>
    </div>
  );
}
