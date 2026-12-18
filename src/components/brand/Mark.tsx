'use client';

import { useId } from 'react';

// The WaslMed mark: a zellige eight-point star (two squares, one turned 45°) with a medical cross cut through it.
// The star is the tile at the heart of Moroccan zellige; the cross is care. Wasl means a link between them.
export function Mark({ size = 28, className = '', cut = 'currentColor' }: { size?: number; className?: string; cut?: string }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <mask id={`m${id}`}>
          <rect x="6.2" y="6.2" width="19.6" height="19.6" rx="3.2" fill="#fff" />
          <rect x="6.2" y="6.2" width="19.6" height="19.6" rx="3.2" fill="#fff" transform="rotate(45 16 16)" />
          <rect x="13.9" y="8.6" width="4.2" height="14.8" rx="2.1" fill="#000" />
          <rect x="8.6" y="13.9" width="14.8" height="4.2" rx="2.1" fill="#000" />
        </mask>
      </defs>
      <rect width="32" height="32" fill={cut === 'currentColor' ? 'currentColor' : cut} mask={`url(#m${id})`} />
    </svg>
  );
}

export function Wordmark({ className = '', arabic = true, tone = 'ink' }: { className?: string; arabic?: boolean; tone?: 'ink' | 'light' }) {
  const light = tone === 'light';
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Mark size={28} className={light ? 'text-[var(--mint)]' : 'text-[var(--jade)]'} />
      <span className={`font-display text-[21px] font-bold leading-none tracking-[-0.045em] ${light ? 'text-white' : 'text-[var(--ink)]'}`}>
        wasl<span className={light ? 'text-[var(--mint)]' : 'text-[var(--jade)]'}>med</span>
      </span>
      {arabic && <span lang="ar" className={`font-arabic text-[15px] translate-y-[1px] ${light ? 'text-white/45' : 'text-[var(--muted)]'}`}>وصل</span>}
    </span>
  );
}
