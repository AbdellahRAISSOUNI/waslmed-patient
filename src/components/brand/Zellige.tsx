'use client';

import { useId } from 'react';

// Zellige tiling: eight-point stars on a square grid, the pattern the mark is cut from.
// Drawn as thin lines so it reads as a printed texture, never as decoration on top of content.
export default function Zellige({ className = '', stroke = 'currentColor', size = 56, opacity = 1 }: { className?: string; stroke?: string; size?: number; opacity?: number }) {
  const id = useId().replace(/:/g, '');
  const s = size, c = s / 2, r = s * 0.34;
  const sq = (rot: number) => {
    const pts = [0, 1, 2, 3].map((k) => {
      const a = ((rot + 45 + k * 90) * Math.PI) / 180;
      return `${(c + r * Math.cos(a)).toFixed(2)},${(c + r * Math.sin(a)).toFixed(2)}`;
    });
    return pts.join(' ');
  };
  return (
    <svg className={className} width="100%" height="100%" aria-hidden="true" style={{ opacity }}>
      <defs>
        <pattern id={`z${id}`} width={s} height={s} patternUnits="userSpaceOnUse">
          <polygon points={sq(0)} fill="none" stroke={stroke} strokeWidth="1" />
          <polygon points={sq(45)} fill="none" stroke={stroke} strokeWidth="1" />
          <circle cx={c} cy={c} r={s * 0.1} fill="none" stroke={stroke} strokeWidth="1" />
          <path d={`M0 0L${s * 0.16} ${s * 0.16}M${s} 0L${s - s * 0.16} ${s * 0.16}M0 ${s}L${s * 0.16} ${s - s * 0.16}M${s} ${s}L${s - s * 0.16} ${s - s * 0.16}`} stroke={stroke} strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#z${id})`} />
    </svg>
  );
}
