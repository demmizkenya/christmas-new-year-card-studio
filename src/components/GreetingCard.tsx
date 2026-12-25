import { forwardRef } from 'react';
import {
  CardConfig,
  getActiveGreeting,
  getCategoryLabel,
  getRecipientSalutation,
  getSeasonYear,
} from '../data/greetings';

interface GreetingCardProps {
  config: CardConfig;
}

export const GreetingCard = forwardRef<HTMLDivElement, GreetingCardProps>(
  function GreetingCard({ config }, ref) {
    const greeting = getActiveGreeting(config);
    const salutation = getRecipientSalutation(
      config.recipientName,
      config.category,
    );
    const year = getSeasonYear(config.occasion);
    const categoryLabel = getCategoryLabel(config.category);
    const seasonMonth = config.occasion === 'christmas' ? 'December' : 'January';
    const seasonWord =
      config.occasion === 'christmas' ? 'Christmas' : 'New Year';
    const sender = config.senderName.trim();

    if (config.templateId === 'broadsheet') {
      return (
        <div
          ref={ref}
          className="flex h-[750px] w-[600px] flex-col overflow-hidden bg-cream-50 p-[34px] text-navy-900 select-none"
        >
          <div className="flex h-full w-full flex-col items-center justify-between border border-navy-900 px-[46px] py-[48px] text-center">
            {/* Folio Header */}
            <div className="flex w-full flex-col items-center">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.26em] text-gold-600">
                {greeting.kicker}
              </p>
              <div className="mt-[26px] h-[1px] w-[52px] bg-gold-500" />
              <h2 className="mt-[30px] font-serif text-[56px] font-medium leading-[1.03] tracking-[-0.015em] text-navy-900">
                {greeting.headline}
              </h2>
              <p className="mt-[14px] font-serif text-[22px] font-normal italic text-gold-600 tabular-nums">
                {year}
              </p>
            </div>

            {/* Body */}
            <div className="my-auto flex w-full max-w-[408px] flex-col items-center py-[24px]">
              <p className="max-w-full break-words font-serif text-[27px] font-medium italic leading-[1.25] text-navy-900">
                {salutation}
              </p>
              <p className="mt-[22px] max-w-full break-words font-serif text-[19px] font-normal leading-[1.68] text-navy-800">
                {greeting.body}
              </p>
            </div>

            {/* Formal Footer */}
            <div className="flex w-full flex-col items-center">
              <div className="mb-[26px] h-[1px] w-full max-w-[220px] bg-cream-200" />
              <p className="font-serif text-[18px] italic text-navy-800">
                {greeting.closing}
              </p>
              {sender && (
                <p className="mt-[8px] max-w-full break-words font-serif text-[24px] font-semibold leading-tight text-navy-900">
                  {sender}
                </p>
              )}
              <p className="mt-[26px] text-[10px] font-medium uppercase tracking-[0.22em] text-navy-700">
                {seasonMonth} {year} · For {categoryLabel}
              </p>
            </div>
          </div>
        </div>
      );
    }

    if (config.templateId === 'midnight') {
      return (
        <div
          ref={ref}
          className="flex h-[750px] w-[600px] flex-col justify-between overflow-hidden bg-navy-900 px-[52px] py-[50px] text-white select-none"
        >
          {/* Monumental Numeral Masthead */}
          <div className="flex flex-col">
            <div className="flex items-start justify-between gap-6">
              <span className="font-serif text-[82px] font-normal leading-[0.86] tracking-[-0.03em] text-gold-400 tabular-nums">
                {year}
              </span>
              <div className="pt-[6px] text-right">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-gold-400">
                  {seasonWord}
                </p>
                <p className="mt-[6px] text-[10px] font-medium uppercase tracking-[0.2em] text-cream-150">
                  For {categoryLabel}
                </p>
              </div>
            </div>
            <div className="mt-[34px] h-[1px] w-full bg-gold-400" />
          </div>

          {/* Left-aligned Editorial Body */}
          <div className="my-auto flex flex-col items-start py-[28px]">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.26em] text-gold-400">
              {greeting.kicker}
            </p>
            <h2 className="mt-[16px] max-w-[460px] font-serif text-[58px] font-medium leading-[1.02] tracking-[-0.015em] text-white">
              {greeting.headline}
            </h2>
            <div className="mt-[28px] h-[1px] w-[64px] bg-gold-400" />
            <p className="mt-[28px] max-w-full break-words font-serif text-[27px] font-medium italic leading-[1.24] text-gold-300">
              {salutation}
            </p>
            <p className="mt-[18px] max-w-[465px] break-words font-serif text-[19px] font-normal leading-[1.68] text-cream-100">
              {greeting.body}
            </p>
          </div>

          {/* Footer Datum */}
          <div className="flex flex-col">
            <div className="mb-[24px] h-[1px] w-full bg-navy-700" />
            <div className="flex items-end justify-between gap-4">
              <div className="min-w-0">
                <p className="font-serif text-[18px] italic text-gold-300">
                  {greeting.closing}
                </p>
                {sender && (
                  <p className="mt-[6px] break-words font-serif text-[24px] font-medium leading-tight text-white">
                    {sender}
                  </p>
                )}
              </div>
              <p className="shrink-0 text-[10px] font-medium uppercase tracking-[0.22em] text-cream-150 tabular-nums">
                {seasonMonth} {year}
              </p>
            </div>
          </div>
        </div>
      );
    }

    if (config.templateId === 'split') {
      return (
        <div
          ref={ref}
          className="flex h-[750px] w-[600px] flex-row overflow-hidden bg-white text-navy-900 select-none"
        >
          {/* Left Navy Editorial Spine */}
          <div className="flex h-full w-[192px] shrink-0 flex-col justify-between bg-navy-900 px-[28px] py-[48px] text-white">
            <div>
              <p className="font-serif text-[46px] font-normal leading-none tracking-[-0.02em] text-gold-400 tabular-nums">
                {year}
              </p>
              <div className="mt-[18px] h-[1px] w-[36px] bg-gold-400" />
              <p className="mt-[16px] text-[10px] font-semibold uppercase tracking-[0.22em] text-cream-100">
                {seasonWord}
              </p>
            </div>

            <div>
              <p className="text-[9.5px] font-medium uppercase tracking-[0.22em] text-gold-300">
                Prepared For
              </p>
              <p className="mt-[6px] font-serif text-[20px] font-medium leading-snug text-white">
                {categoryLabel}
              </p>
              <div className="mt-[22px] h-[1px] w-full bg-navy-700" />
              <p className="mt-[16px] text-[9.5px] font-medium uppercase tracking-[0.2em] text-cream-150">
                {seasonMonth} Edition
              </p>
            </div>
          </div>

          {/* Champagne Gold Vertical Seam */}
          <div className="h-full w-[3px] shrink-0 bg-gold-500" />

          {/* Right White Reading Canvas */}
          <div className="flex h-full min-w-0 flex-1 flex-col justify-between px-[42px] py-[48px]">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-600">
                {greeting.kicker}
              </p>
              <h2 className="mt-[16px] font-serif text-[48px] font-semibold leading-[1.03] tracking-[-0.015em] text-navy-900">
                {greeting.headline}
              </h2>
              <div className="mt-[24px] h-[1px] w-full bg-cream-200" />
            </div>

            <div className="my-auto py-[24px]">
              <p className="max-w-full break-words font-serif text-[25px] font-medium italic leading-[1.25] text-navy-900">
                {salutation}
              </p>
              <p className="mt-[20px] max-w-full break-words font-serif text-[18.5px] font-normal leading-[1.7] text-navy-800">
                {greeting.body}
              </p>
            </div>

            <div>
              <div className="mb-[22px] h-[1px] w-[48px] bg-gold-500" />
              <p className="font-serif text-[17.5px] italic text-navy-700">
                {greeting.closing}
              </p>
              {sender && (
                <p className="mt-[6px] max-w-full break-words font-serif text-[23px] font-semibold leading-tight text-navy-900">
                  {sender}
                </p>
              )}
            </div>
          </div>
        </div>
      );
    }

    // Diplomatic Letter (default 4th template)
    return (
      <div
        ref={ref}
        className="flex h-[750px] w-[600px] flex-col overflow-hidden bg-cream-50 text-navy-900 select-none"
      >
        {/* Solid Navy Header Band */}
        <div className="flex h-[222px] w-full shrink-0 flex-col items-center justify-center bg-navy-900 px-[48px] text-center">
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.28em] text-gold-400">
            {greeting.kicker}
          </p>
          <h2 className="mt-[14px] font-serif text-[52px] font-medium leading-[1.06] tracking-[-0.01em] text-white">
            {greeting.headline}
          </h2>
          <p className="mt-[14px] text-[10.5px] font-medium uppercase tracking-[0.24em] text-cream-150 tabular-nums">
            {seasonWord} · {year}
          </p>
        </div>

        {/* Crisp Champagne Gold Dividing Bar */}
        <div className="h-[4px] w-full shrink-0 bg-gold-500" />

        {/* Warm Cream Correspondence Body */}
        <div className="flex flex-1 flex-col justify-between px-[56px] py-[44px]">
          <div className="flex items-center justify-between border-b border-cream-200 pb-[18px]">
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-navy-700">
              Personal Correspondence
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold-600 tabular-nums">
              {seasonMonth} {year}
            </span>
          </div>

          <div className="my-auto py-[28px]">
            <p className="max-w-full break-words font-serif text-[27px] font-medium italic leading-[1.25] text-navy-900">
              {salutation}
            </p>
            <p className="mt-[22px] max-w-[465px] break-words font-serif text-[19.5px] font-normal leading-[1.72] text-navy-800">
              {greeting.body}
            </p>
          </div>

          <div className="flex items-end justify-between gap-6 border-t border-cream-200 pt-[22px]">
            <div className="min-w-0">
              <p className="font-serif text-[18px] italic text-navy-700">
                {greeting.closing}
              </p>
              {sender && (
                <p className="mt-[6px] break-words font-serif text-[24px] font-semibold leading-tight text-navy-900">
                  {sender}
                </p>
              )}
            </div>
            <p className="shrink-0 text-right text-[10px] font-medium uppercase tracking-[0.2em] text-gold-600">
              For {categoryLabel}
            </p>
          </div>
        </div>
      </div>
    );
  },
);
