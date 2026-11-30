import React, { useEffect, useState } from 'react';

interface WaveformVisualizerProps {
  isListening: boolean;
  barCount?: number;
}

export const WaveformVisualizer: React.FC<WaveformVisualizerProps> = ({
  isListening,
  barCount = 18,
}) => {
  const [barHeights, setBarHeights] = useState<number[]>(() =>
    Array.from({ length: barCount }, () => 14)
  );

  useEffect(() => {
    if (!isListening) {
      setBarHeights(Array.from({ length: barCount }, () => 14));
      return;
    }

    const interval = setInterval(() => {
      setBarHeights(
        Array.from({ length: barCount }, (_, i) => {
          const centerDist = Math.abs(i - barCount / 2) / (barCount / 2);
          const maxH = 50 - centerDist * 22;
          return Math.floor(Math.random() * (maxH - 12)) + 12;
        })
      );
    }, 90);

    return () => clearInterval(interval);
  }, [isListening, barCount]);

  return (
    <div className="flex items-center justify-center gap-1.5 h-16 px-4 py-2 bg-[#0B1322] border border-[#1E2D44] rounded-2xl">
      {barHeights.map((h, idx) => (
        <div
          key={idx}
          className="w-1.5 rounded-full transition-all duration-100 ease-out"
          style={{
            height: `${h}px`,
            background: isListening
              ? 'linear-gradient(180deg, #00D4FF 0%, #3688FF 100%)'
              : '#1E2D44',
            opacity: isListening ? 1 : 0.6,
          }}
        />
      ))}
    </div>
  );
};
