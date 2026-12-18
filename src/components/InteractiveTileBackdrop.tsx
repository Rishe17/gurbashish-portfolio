import React, { useMemo, useState } from 'react';

export const InteractiveTileBackdrop: React.FC = () => {
  const [litTiles, setLitTiles] = useState<Record<number, number>>({});
  const tiles = useMemo(() => Array.from({ length: 72 }, (_, idx) => idx), []);

  const activateTile = (idx: number) => {
    const now = Date.now();
    setLitTiles((prev) => ({ ...prev, [idx]: now }));
    window.setTimeout(() => {
      setLitTiles((prev) => {
        if (prev[idx] !== now) return prev;
        const copy = { ...prev };
        delete copy[idx];
        return copy;
      });
    }, 650);
  };

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 grid grid-cols-6 sm:grid-cols-9 lg:grid-cols-12 gap-1.5 p-2 opacity-65"
    >
      {tiles.map((idx) => {
        const isLit = Boolean(litTiles[idx]);
        return (
          <div
            key={idx}
            onMouseEnter={() => activateTile(idx)}
            className="rounded-lg border transition-all duration-500"
            style={{
              borderColor: isLit ? 'var(--accent-mint-solid)' : 'var(--tile-border)',
              backgroundColor: isLit ? 'var(--spotlight)' : 'transparent',
              transform: isLit ? 'scale(0.96)' : 'scale(1)',
            }}
          />
        );
      })}
    </div>
  );
};
