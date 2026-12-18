import React, { useRef, useState } from 'react';

interface HoverTileProps {
  children: React.ReactNode;
  className?: string;
  ribbon?: string;
  ribbonTone?: 'mint' | 'amber' | 'crimson' | 'violet';
  onClick?: () => void;
}

const RIBBON_COLORS = {
  mint: 'bg-[var(--accent-mint-solid)] text-[#04120e]',
  amber: 'bg-[#f97316] text-white',
  crimson: 'bg-[#ff4757] text-white',
  violet: 'bg-[#8b5cf6] text-white',
};

export const HoverTile: React.FC<HoverTileProps> = ({
  children,
  className = '',
  ribbon,
  ribbonTone = 'mint',
  onClick,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <div
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords((prev) => ({ ...prev, active: false }))}
      className={`hover-tile overflow-hidden rounded-2xl ${className}`}
    >
      {/* Interactive cursor spotlight inside tile */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(320px circle at ${coords.x}px ${coords.y}px, var(--spotlight), transparent 65%)`,
        }}
      />

      {/* Optional angled corner ribbon */}
      {ribbon && <span className={`corner-ribbon z-10 ${RIBBON_COLORS[ribbonTone]}`}>{ribbon}</span>}

      <div className="relative z-[1] h-full">{children}</div>
    </div>
  );
};
