import { useEffect, useRef, useState } from 'react';
import { CardConfig } from '../data/greetings';
import { EXPORT_HEIGHT, EXPORT_WIDTH } from '../lib/cardExport';
import { GreetingCard } from './GreetingCard';

interface ScaledCardProps {
  config: CardConfig;
  className?: string;
}

export function ScaledCard({ config, className = '' }: ScaledCardProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(0.5);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.getBoundingClientRect().width;
      if (width > 0) {
        setScale(width / EXPORT_WIDTH);
      }
    };

    updateScale();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateScale);
      observer.observe(el);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative aspect-[4/5] w-full overflow-hidden ${className}`}
    >
      <div
        className="absolute top-0 left-0 origin-top-left pointer-events-none"
        style={{
          width: `${EXPORT_WIDTH}px`,
          height: `${EXPORT_HEIGHT}px`,
          transform: `scale(${scale})`,
        }}
      >
        <GreetingCard config={config} />
      </div>
    </div>
  );
}
