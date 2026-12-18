'use client';

import { useId } from 'react';

// The original WaslMed logo, redrawn: a chain link, a heartbeat line and a heart.
// Strokes are thicker and fully rounded so it sits with the rest of the brand.

type Tone = 'color' | 'white';

export function Mark({ className = 'h-8', tone = 'color' }: { className?: string; tone?: Tone; gap?: string }) {
  const g = tone === 'white' ? '#fff' : 'var(--leaf)';
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 128 52" className={className} aria-hidden fill="none" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        {/* each link is cut where the other passes over it, so they interlock on any background */}
        <mask id={`a${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="128" height="52">
          <rect width="128" height="52" fill="#fff" />
          <circle cx="27" cy="34.5" r="6.5" fill="#000" />
        </mask>
        <mask id={`b${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="128" height="52">
          <rect width="128" height="52" fill="#fff" />
          <circle cx="27" cy="17.5" r="6.5" fill="#000" />
        </mask>
      </defs>
      <rect x="4" y="17" width="29" height="18" rx="9" stroke={g} strokeWidth="6" mask={`url(#a${id})`} />
      <rect x="21" y="17" width="29" height="18" rx="9" stroke={g} strokeWidth="6" mask={`url(#b${id})`} />
      {/* heartbeat */}
      <path d="M50 26h9l5-9 6 19 6-12 6 21 10-40 6 15" stroke={g} strokeWidth="6" />
      {/* heart */}
      <path
        d="M114 46c-8-5.4-13.5-10.2-13.5-16.6 0-4.6 3.4-7.9 7.6-7.9 2.6 0 4.6 1.3 5.9 3.4 1.3-2.1 3.3-3.4 5.9-3.4 4.2 0 7.6 3.3 7.6 7.9 0 6.4-5.5 11.2-13.5 16.6z"
        fill={g}
        stroke={g}
        strokeWidth="2"
        transform="translate(-6 -4)"
      />
    </svg>
  );
}

// Square app tile: the heart with its heartbeat, for tabs, the QR centre and small sizes.
export function MarkTile({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <rect width="48" height="48" rx="14" fill="var(--leaf)" />
      <rect y="40" width="48" height="8" rx="4" fill="var(--leaf-dark)" opacity=".0" />
      <path
        d="M24 38C14 31.5 8 25.6 8 18.6 8 13.3 12 9.5 16.9 9.5c3 0 5.4 1.5 7.1 4 1.7-2.5 4.1-4 7.1-4C36 9.5 40 13.3 40 18.6 40 25.6 34 31.5 24 38z"
        fill="#fff"
      />
      <path d="M11 22h7l3-5 4 10 3-6h9" stroke="var(--leaf)" strokeWidth="3.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Wordmark({ arabic = false, tone = 'ink', className = '' }: { arabic?: boolean; tone?: 'ink' | 'light'; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Mark className="h-7 w-auto" tone={tone === 'light' ? 'white' : 'color'} />
      <span className={`text-[22px] font-black tracking-[-0.03em] ${tone === 'light' ? 'text-white' : 'text-[var(--ink)]'}`}>
        Wasl<span className={tone === 'light' ? 'text-white/80' : 'text-[var(--sky)]'}>Med</span>
      </span>
      {arabic && <span className={`font-arabic text-[17px] font-semibold ${tone === 'light' ? 'text-white/70' : 'text-[var(--muted)]'}`}>وصل</span>}
    </span>
  );
}
