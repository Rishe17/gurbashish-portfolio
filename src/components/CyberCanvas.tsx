import React, { useEffect, useRef } from 'react';

interface Block {
  x: number;
  y: number;
  w: number;
  h: number;
  kind: 'sage' | 'deep' | 'bright' | 'ember';
  alpha: number;
  target: number;
  speed: number;
}

export const CyberCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let w = 0;
    let h = 0;
    let blocks: Block[] = [];

    const buildGrid = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
      blocks = [];

      const cellW = 24;
      const cellH = 20;
      const cols = Math.ceil(w / cellW);
      const rows = Math.ceil(h / cellH);

      const hotSpots = [
        { cx: cols * 0.48, cy: rows * 0.3, r: 3.4 },
        { cx: cols * 0.86, cy: rows * 0.42, r: 2.5 },
      ];

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const isNearHot = hotSpots.some(
            (hs) => Math.hypot(c - hs.cx, r - hs.cy) < hs.r && Math.random() < 0.62,
          );
          const rand = Math.random();
          if (!isNearHot && rand > 0.54) continue;

          const spanW = Math.random() < 0.24 ? cellW * 2 - 1 : cellW - 1;
          const spanH = Math.random() < 0.18 ? cellH * 2 - 1 : cellH - 1;

          let kind: Block['kind'] = 'deep';
          if (isNearHot) {
            kind = Math.random() < 0.62 ? 'ember' : 'bright';
          } else if (rand < 0.13) {
            kind = 'bright';
          } else if (rand < 0.36) {
            kind = 'sage';
          }

          blocks.push({
            x: c * cellW,
            y: r * cellH,
            w: spanW,
            h: spanH,
            kind,
            alpha: Math.random() * 0.45 + 0.14,
            target: Math.random() * 0.55 + 0.16,
            speed: Math.random() * 0.012 + 0.004,
          });
        }
      }
    };

    const render = () => {
      ctx.clearRect(0, 0, w, h);
      const isLight = document.documentElement.classList.contains('light');
      const lightScale = isLight ? 0.38 : 1;

      for (const b of blocks) {
        b.alpha += (b.target - b.alpha) * b.speed * 3;
        if (Math.abs(b.target - b.alpha) < 0.02) {
          b.target = Math.random() * 0.55 + 0.12;
        }

        const verticalFade = Math.max(0, 1 - Math.pow(b.y / h, 1.3));
        const a = b.alpha * verticalFade * lightScale;
        if (a <= 0.005) continue;

        if (b.kind === 'ember') {
          ctx.fillStyle = `rgba(234, 88, 12, ${Math.min(0.82, a * 1.1)})`;
        } else if (b.kind === 'bright') {
          ctx.fillStyle = isLight
            ? `rgba(16, 185, 129, ${a * 0.72})`
            : `rgba(110, 231, 168, ${a * 0.6})`;
        } else if (b.kind === 'sage') {
          ctx.fillStyle = isLight
            ? `rgba(5, 150, 105, ${a * 0.45})`
            : `rgba(63, 125, 97, ${a * 0.68})`;
        } else {
          ctx.fillStyle = isLight
            ? `rgba(209, 250, 229, ${a * 0.95})`
            : `rgba(14, 42, 46, ${a * 0.92})`;
        }
        ctx.fillRect(b.x, b.y, b.w, b.h);
      }

      rafId = window.requestAnimationFrame(render);
    };

    buildGrid();
    render();

    window.addEventListener('resize', buildGrid);
    return () => {
      window.removeEventListener('resize', buildGrid);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="relative h-[155px] sm:h-[185px] w-full overflow-hidden select-none">
      <canvas ref={canvasRef} className="h-full w-full" />
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(4, 13, 16, 0.25) 2px, rgba(4, 13, 16, 0.25) 4px)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, transparent 0%, transparent 50%, var(--bg-primary) 100%)',
        }}
      />

      {/* Crisp telemetry tags floating inside the pixel bar */}
      <div className="hidden sm:inline-flex items-center gap-1.5 absolute top-[28%] left-[12%] rounded-[4px] bg-[#ff4757] px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-white shadow-lg shadow-[#ff4757]/25">
        <span className="h-1.5 w-1.5 bg-white/95" />
        94% SELF-HEALING VERIFIED!
      </div>

      <div className="hidden md:inline-flex items-center gap-1.5 absolute top-[20%] left-[52%] rounded-[4px] bg-[#ff4757] px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-white shadow-lg shadow-[#ff4757]/25">
        <span className="h-1.5 w-1.5 bg-white/95" />
        300K+ EVENTS/S VALIDATED!
      </div>

      <div className="hidden lg:inline-flex items-center gap-1.5 absolute top-[44%] right-[10%] rounded-[4px] border border-[var(--border-strong)] bg-[var(--bg-card)]/90 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[var(--accent-mint)]">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-mint-solid)]" />
        EKF + CONFORMAL ACTIVE
      </div>
    </div>
  );
};
