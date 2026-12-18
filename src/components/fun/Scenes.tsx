// Flat illustrations drawn for the WaslMed home page.

function qrBits(seed: number, n = 7) {
  const out: [number, number][] = [];
  let s = seed;
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      s = (s * 9301 + 49297) % 233280;
      const corner = (x < 2 && y < 2) || (x > n - 3 && y < 2) || (x < 2 && y > n - 3);
      if (!corner && s / 233280 > 0.5) out.push([x, y]);
    }
  return out;
}

export function Sparkle({ x, y, s = 1, c = 'var(--sun)' }: { x: number; y: number; s?: number; c?: string }) {
  return <path transform={`translate(${x} ${y}) scale(${s})`} d="M0-12C1.5-3 3-1.5 12 0 3 1.5 1.5 3 0 12-1.5 3-3 1.5-12 0-3-1.5-1.5-3 0-12z" fill={c} />;
}

// The front desk: a patient's phone shows the pass, the clinic tablet reads it.
export function ScanScene({ className = 'w-full' }: { className?: string }) {
  const bits = qrBits(7);
  return (
    <svg viewBox="0 0 480 380" className={className} aria-hidden>
      <circle cx="244" cy="196" r="168" fill="var(--sky-soft)" />
      <Sparkle x={70} y={74} s={1.1} />
      <Sparkle x={420} y={66} s={0.8} c="var(--leaf)" />
      <Sparkle x={448} y={250} s={0.7} c="var(--berry)" />

      {/* desk */}
      <rect x="28" y="300" width="424" height="34" rx="17" fill="var(--sun-dark)" />
      <rect x="28" y="294" width="424" height="30" rx="15" fill="var(--sun)" />

      {/* clinic tablet */}
      <path d="M318 294l10-34h28l10 34z" fill="#C9D3DB" />
      <rect x="236" y="104" width="206" height="164" rx="22" fill="var(--ink)" />
      <rect x="248" y="116" width="182" height="140" rx="12" fill="#fff" />
      <circle cx="270" cy="140" r="12" fill="var(--grape)" />
      <text x="270" y="144.5" textAnchor="middle" fontSize="11" fontWeight="900" fill="#fff" fontFamily="var(--font-ui)">SI</text>
      <rect x="290" y="131" width="80" height="8" rx="4" fill="var(--ink)" />
      <rect x="290" y="144" width="54" height="6" rx="3" fill="#C9D3DB" />
      <rect x="260" y="164" width="158" height="26" rx="8" fill="var(--berry)" />
      <circle cx="274" cy="177" r="5" fill="#fff" />
      <rect x="286" y="173" width="86" height="8" rx="4" fill="#fff" />
      <rect x="260" y="200" width="74" height="44" rx="8" fill="var(--sky-soft)" />
      <rect x="268" y="210" width="40" height="6" rx="3" fill="var(--sky)" />
      <rect x="268" y="224" width="54" height="10" rx="4" fill="var(--sky-dark)" />
      <rect x="344" y="200" width="74" height="44" rx="8" fill="var(--leaf-soft)" />
      <rect x="352" y="210" width="40" height="6" rx="3" fill="var(--leaf)" />
      <rect x="352" y="224" width="54" height="10" rx="4" fill="var(--leaf-dark)" />

      {/* read confirmed */}
      <circle cx="436" cy="108" r="24" fill="var(--leaf-dark)" />
      <circle cx="436" cy="104" r="24" fill="var(--leaf)" />
      <path d="M425 104l8 8 14-15" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />

      {/* beam */}
      <path d="M176 150c22-40 50-52 66-46" stroke="var(--sky)" strokeWidth="6" strokeDasharray="2 14" strokeLinecap="round" fill="none" />
      <path d="M186 196c26-10 40-12 54-10" stroke="var(--sky)" strokeWidth="6" strokeDasharray="2 14" strokeLinecap="round" fill="none" />

      {/* patient's phone, held up */}
      <g transform="rotate(-9 120 200)">
        <rect x="58" y="82" width="124" height="228" rx="26" fill="var(--ink)" />
        <rect x="68" y="94" width="104" height="204" rx="18" fill="var(--leaf)" />
        <rect x="102" y="100" width="36" height="8" rx="4" fill="var(--ink)" />
        <rect x="80" y="122" width="54" height="8" rx="4" fill="#fff" opacity=".85" />
        <rect x="80" y="136" width="34" height="14" rx="7" fill="#fff" />
        <rect x="80" y="166" width="80" height="80" rx="12" fill="#fff" />
        {bits.map(([x, y]) => (
          <rect key={`${x}${y}`} x={88 + x * 9.4} y={174 + y * 9.4} width="8" height="8" rx="2" fill="var(--ink)" />
        ))}
        {[[88, 174], [135, 174], [88, 221]].map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="17" height="17" rx="4" fill="none" stroke="var(--ink)" strokeWidth="4" />
        ))}
        <rect x="80" y="258" width="80" height="24" rx="12" fill="var(--leaf-dark)" />
      </g>
      {/* hand */}
      <path d="M62 300c-6-26 6-44 24-48l40 6c8 2 8 14 0 16l-22 2 6 30z" fill="#F2B48C" />
      <path d="M118 262c10 0 12 10 4 13" stroke="#D9906A" strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

// A small trophy for the prize badge.
export function Trophy({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path d="M8 4h16v7a8 8 0 0 1-16 0z" fill="var(--sun)" />
      <path d="M8 7H4v2a5 5 0 0 0 5 5M24 7h4v2a5 5 0 0 1-5 5" stroke="var(--sun-dark)" strokeWidth="2.6" fill="none" />
      <rect x="14" y="18" width="4" height="6" fill="var(--sun-dark)" />
      <rect x="9" y="24" width="14" height="5" rx="2.5" fill="var(--sun-dark)" />
      <rect x="11" y="6.5" width="3" height="7" rx="1.5" fill="#fff" opacity=".5" />
    </svg>
  );
}
