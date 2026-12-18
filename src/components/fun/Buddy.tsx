'use client';

import { useId } from 'react';

// Nabd (نبض, "pulse"): the heart from the WaslMed logo, brought to life as the app's guide.
export type Pose = 'wave' | 'hold' | 'cheer' | 'idle';

const BODY =
  'M100 170C54 140 22 112 22 75 22 47 42 29 66 29c15 0 27 8 34 21 7-13 19-21 34-21 24 0 44 18 44 46 0 37-32 65-78 95z';

export default function Buddy({ pose = 'idle', className = 'w-40', look = 0 }: { pose?: Pose; className?: string; look?: number }) {
  const id = useId().replace(/:/g, '');
  const happy = pose === 'cheer' || pose === 'wave';
  const px = look * 3;
  return (
    <svg viewBox="-6 0 212 200" className={className} aria-hidden>
      <defs>
        <clipPath id={`b${id}`}>
          <path d={BODY} />
        </clipPath>
      </defs>

      {/* ground shadow */}
      <ellipse cx="100" cy="190" rx="46" ry="7" fill="#1D2B36" opacity=".08" />

      {/* feet */}
      <ellipse cx="82" cy="181" rx="15" ry="8" fill="var(--leaf-dark)" />
      <ellipse cx="118" cy="181" rx="15" ry="8" fill="var(--leaf-dark)" />

      {/* arms behind the body for the hold pose */}
      {pose === 'hold' && (
        <g stroke="var(--leaf-dark)" strokeWidth="13" strokeLinecap="round" fill="none">
          <path d="M40 104c-6 18 4 34 24 40" />
          <path d="M160 104c6 18-4 34-24 40" />
        </g>
      )}

      {/* body with a darker rim at the lower right */}
      <path d={BODY} fill="var(--leaf-dark)" stroke="var(--leaf-dark)" strokeWidth="10" strokeLinejoin="round" />
      <g clipPath={`url(#b${id})`}>
        <path d={BODY} fill="var(--leaf)" transform="translate(-5 -7)" />
        <ellipse cx="60" cy="62" rx="17" ry="9" fill="#fff" opacity=".35" transform="rotate(-32 60 62)" />
        <circle cx="82" cy="50" r="4" fill="#fff" opacity=".35" />
      </g>

      {/* heartbeat across the belly, as in the logo */}
      <path d="M66 128h14l6-11 8 22 7-15h31" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity=".9" />

      {/* eyes */}
      <g>
        <ellipse cx="78" cy="84" rx="15" ry="17" fill="#fff" />
        <ellipse cx="122" cy="84" rx="15" ry="17" fill="#fff" />
        <circle cx={80 + px} cy="88" r="8.5" fill="var(--ink)" />
        <circle cx={124 + px} cy="88" r="8.5" fill="var(--ink)" />
        <circle cx={83 + px} cy="84" r="3" fill="#fff" />
        <circle cx={127 + px} cy="84" r="3" fill="#fff" />
      </g>

      {/* cheeks */}
      <ellipse cx="62" cy="106" rx="9" ry="5" fill="#FFA3A6" />
      <ellipse cx="138" cy="106" rx="9" ry="5" fill="#FFA3A6" />

      {/* mouth */}
      {happy ? (
        <g>
          <path d="M88 103c0 10 5.4 15 12 15s12-5 12-15z" fill="var(--ink)" />
          <path d="M94 113c2-3 10-3 12 0-2 3-10 3-12 0z" fill="#FF6E73" />
        </g>
      ) : (
        <path d="M89 104q11 10 22 0" stroke="var(--ink)" strokeWidth="5" fill="none" strokeLinecap="round" />
      )}

      {/* arms in front */}
      <g stroke="var(--leaf-dark)" strokeWidth="13" strokeLinecap="round" fill="none">
        {pose === 'idle' && (
          <>
            <path d="M34 100c-10 10-12 22-6 30" />
            <path d="M166 100c10 10 12 22 6 30" />
          </>
        )}
        {pose === 'wave' && (
          <>
            <path d="M34 100c-10 10-12 22-6 30" />
            <path d="M168 100c18-6 28-24 24-44" />
          </>
        )}
        {pose === 'cheer' && (
          <>
            <path d="M32 100c-18-6-28-24-24-44" />
            <path d="M168 100c18-6 28-24 24-44" />
          </>
        )}
      </g>
      {pose === 'wave' && <circle cx="192" cy="52" r="9" fill="var(--leaf-dark)" />}
      {pose === 'cheer' && (
        <>
          <circle cx="8" cy="52" r="9" fill="var(--leaf-dark)" />
          <circle cx="192" cy="52" r="9" fill="var(--leaf-dark)" />
        </>
      )}
    </svg>
  );
}
