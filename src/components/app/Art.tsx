// Page illustrations, drawn in the same style as the rest of the WaslMed world:
// flat shapes, light from the top left, a darker shade on the lower right.

const ink = '#1D2B36';

export function PassArt({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 150" className={className} aria-hidden>
      <ellipse cx="92" cy="142" rx="56" ry="6" fill={ink} opacity=".12" />
      <g transform="rotate(-8 90 76)">
        <rect x="54" y="10" width="74" height="128" rx="16" fill="#1D2B36" />
        <rect x="59" y="16" width="64" height="116" rx="12" fill="#fff" />
        <rect x="78" y="20" width="26" height="6" rx="3" fill="#1D2B36" />
        <rect x="64" y="32" width="54" height="72" rx="9" fill="#3DB64B" />
        <rect x="70" y="58" width="42" height="40" rx="6" fill="#fff" />
        {[0, 1, 2, 3, 4].map((r) => [0, 1, 2, 3, 4].map((c) => ((r * 5 + c) * 7) % 3 ? (
          <rect key={`${r}${c}`} x={74 + c * 7} y={62 + r * 6.4} width="5.4" height="5" rx="1" fill="#1D2B36" />
        ) : null))}
        <rect x="70" y="38" width="28" height="5" rx="2.5" fill="#fff" opacity=".85" />
        <rect x="70" y="47" width="20" height="5" rx="2.5" fill="#FF5B60" />
        <rect x="66" y="110" width="50" height="14" rx="7" fill="#E6F2FE" />
      </g>
      <path d="M30 60a40 40 0 0 1 0 40M20 52a52 52 0 0 1 0 56" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" opacity=".7" />
      <circle cx="150" cy="40" r="16" fill="#FFC530" />
      <path d="M143 40l5 5 9-10" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PillsArt({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 150" className={className} aria-hidden>
      <ellipse cx="90" cy="140" rx="64" ry="7" fill={ink} opacity=".12" />
      <rect x="56" y="34" width="62" height="102" rx="14" fill="#E0A200" />
      <rect x="52" y="30" width="62" height="102" rx="14" fill="#FFC530" />
      <rect x="52" y="30" width="22" height="102" rx="11" fill="#FFE47F" opacity=".55" />
      <rect x="46" y="12" width="74" height="26" rx="9" fill="#fff" />
      <rect x="46" y="30" width="74" height="8" fill="#E3E9EE" />
      <rect x="60" y="62" width="46" height="44" rx="8" fill="#fff" />
      <path d="M83 70v28M69 84h28" stroke="#3DB64B" strokeWidth="8" strokeLinecap="round" />
      <g transform="rotate(-30 142 110)">
        <rect x="120" y="100" width="44" height="20" rx="10" fill="#2B8CEE" />
        <path d="M142 100h12a10 10 0 0 1 0 20h-12z" fill="#fff" />
        <rect x="126" y="104" width="12" height="4" rx="2" fill="#fff" opacity=".5" />
      </g>
      <circle cx="30" cy="118" r="13" fill="#fff" />
      <path d="M21 118h18" stroke="#E3E9EE" strokeWidth="3" />
      <circle cx="148" cy="44" r="9" fill="#FF5B60" />
    </svg>
  );
}

export function VisitArt({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 150" className={className} aria-hidden>
      <ellipse cx="90" cy="142" rx="70" ry="6" fill={ink} opacity=".12" />
      <rect x="30" y="40" width="104" height="98" rx="16" fill="#DCE6EE" />
      <rect x="26" y="36" width="104" height="98" rx="16" fill="#fff" />
      <path d="M26 52a16 16 0 0 1 16-16h72a16 16 0 0 1 16 16v12H26z" fill="#FF5B60" />
      {[48, 78, 108].map((x) => <rect key={x} x={x - 4} y="26" width="8" height="20" rx="4" fill="#AEBBC6" />)}
      {Array.from({ length: 12 }).map((_, i) => {
        const x = 40 + (i % 4) * 22, y = 78 + Math.floor(i / 4) * 18;
        return i === 6 ? <circle key={i} cx={x + 4} cy={y + 4} r="9" fill="#8E6CF5" /> : <rect key={i} x={x} y={y} width="10" height="9" rx="3" fill="#E6EDF2" />;
      })}
      <g transform="translate(114 64)">
        <rect x="6" y="30" width="50" height="46" rx="4" fill="#DCE6EE" />
        <rect x="0" y="26" width="50" height="46" rx="4" fill="#fff" />
        <rect x="-4" y="20" width="58" height="9" rx="3" fill="#2A9236" />
        <rect x="18" y="48" width="14" height="24" rx="7" fill="#2B8CEE" />
        <circle cx="25" cy="8" r="12" fill="#3DB64B" />
        <path d="M25 2v12M19 8h12" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function FolderArt({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 150" className={className} aria-hidden>
      <ellipse cx="90" cy="140" rx="70" ry="6" fill={ink} opacity=".12" />
      <path d="M22 36a10 10 0 0 1 10-10h38l12 12h66a10 10 0 0 1 10 10v82a10 10 0 0 1-10 10H32a10 10 0 0 1-10-10z" fill="#1A6CC2" />
      <rect x="36" y="22" width="104" height="70" rx="6" fill="#fff" transform="rotate(-6 88 56)" />
      <rect x="44" y="30" width="96" height="70" rx="6" fill="#F3F7F9" transform="rotate(4 92 64)" />
      <rect x="56" y="44" width="50" height="6" rx="3" fill="#C9D3DB" transform="rotate(4 92 64)" />
      <rect x="56" y="56" width="66" height="6" rx="3" fill="#C9D3DB" transform="rotate(4 92 64)" />
      <path d="M22 66a10 10 0 0 1 10-10h116a10 10 0 0 1 10 10v64a10 10 0 0 1-10 10H32a10 10 0 0 1-10-10z" fill="#2B8CEE" />
      <path d="M22 66a10 10 0 0 1 10-10h116a10 10 0 0 1 10 10v6H22z" fill="#5AA8F3" />
      <path d="M90 124c-14-9-21-16-21-24a10 10 0 0 1 21-5 10 10 0 0 1 21 5c0 8-7 15-21 24z" fill="#fff" />
      <path d="M72 104h8l4-7 6 14 4-7h12" stroke="#FF5B60" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function DoctorsArt({ className = '' }: { className?: string }) {
  const card = (x: number, y: number, r: number, c: string, i: string) => (
    <g transform={`rotate(${r} ${x + 40} ${y + 50})`}>
      <rect x={x + 4} y={y + 6} width="80" height="100" rx="14" fill="#DCE6EE" />
      <rect x={x} y={y} width="80" height="100" rx="14" fill="#fff" />
      <rect x={x} y={y} width="80" height="30" rx="14" fill={c} />
      <rect x={x} y={y + 20} width="80" height="10" fill={c} />
      <circle cx={x + 40} cy={y + 36} r="16" fill={c} stroke="#fff" strokeWidth="4" />
      <text x={x + 40} y={y + 41} textAnchor="middle" fontSize="13" fontWeight="900" fill="#fff" fontFamily="var(--font-ui)">{i}</text>
      <rect x={x + 16} y={y + 62} width="48" height="6" rx="3" fill="#C9D3DB" />
      <rect x={x + 22} y={y + 74} width="36" height="6" rx="3" fill="#E3E9EE" />
    </g>
  );
  return (
    <svg viewBox="0 0 180 150" className={className} aria-hidden>
      <ellipse cx="92" cy="142" rx="72" ry="6" fill={ink} opacity=".12" />
      {card(8, 30, -10, '#2B8CEE', 'NT')}
      {card(92, 30, 10, '#FFC530', 'PA')}
      {card(50, 18, 0, '#3DB64B', 'YB')}
    </svg>
  );
}

export function ChatArt({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 150" className={className} aria-hidden>
      <ellipse cx="90" cy="142" rx="64" ry="6" fill={ink} opacity=".12" />
      <path d="M18 34a16 16 0 0 1 16-16h84a16 16 0 0 1 16 16v42a16 16 0 0 1-16 16H58l-22 18v-18h-2a16 16 0 0 1-16-16z" fill="#1A6CC2" opacity=".45" transform="translate(4 5)" />
      <path d="M18 34a16 16 0 0 1 16-16h84a16 16 0 0 1 16 16v42a16 16 0 0 1-16 16H58l-22 18v-18h-2a16 16 0 0 1-16-16z" fill="#fff" />
      {[52, 76, 100].map((x) => <circle key={x} cx={x} cy="55" r="7" fill="#2B8CEE" />)}
      <path d="M78 84a14 14 0 0 1 14-14h60a14 14 0 0 1 14 14v30a14 14 0 0 1-14 14h-2v16l-18-16H92a14 14 0 0 1-14-14z" fill="#2A9236" transform="translate(3 4)" />
      <path d="M78 84a14 14 0 0 1 14-14h60a14 14 0 0 1 14 14v30a14 14 0 0 1-14 14h-2v16l-18-16H92a14 14 0 0 1-14-14z" fill="#3DB64B" />
      <path d="M122 112c-10-7-15-12-15-18a7 7 0 0 1 15-3 7 7 0 0 1 15 3c0 6-5 11-15 18z" fill="#fff" />
    </svg>
  );
}

export function LabArt({ className = '' }: { className?: string }) {
  const tube = (x: number, h: number, c: string) => (
    <g>
      <rect x={x} y="34" width="22" height="96" rx="11" fill="#fff" stroke="#DCE6EE" strokeWidth="3" />
      <rect x={x + 3} y={130 - h} width="16" height={h - 3} rx="8" fill={c} />
      <rect x={x + 5} y="42" width="4" height="70" rx="2" fill="#fff" opacity=".8" />
      <rect x={x - 3} y="28" width="28" height="10" rx="5" fill="#AEBBC6" />
    </g>
  );
  return (
    <svg viewBox="0 0 180 150" className={className} aria-hidden>
      <ellipse cx="90" cy="142" rx="70" ry="6" fill={ink} opacity=".12" />
      <rect x="20" y="104" width="140" height="34" rx="8" fill="#1A6CC2" />
      <rect x="20" y="104" width="140" height="10" rx="5" fill="#5AA8F3" />
      {tube(36, 64, '#FF5B60')}
      {tube(68, 40, '#FFC530')}
      {tube(100, 80, '#3DB64B')}
      <g transform="translate(128 52)">
        <path d="M8 0h16v26l18 40a8 8 0 0 1-7 12H-3a8 8 0 0 1-7-12L8 26z" fill="#fff" stroke="#DCE6EE" strokeWidth="3" />
        <path d="M-4 54h40l6 12a8 8 0 0 1-7 12H-3a8 8 0 0 1-7-12z" fill="#8E6CF5" />
        <circle cx="14" cy="64" r="3" fill="#fff" opacity=".7" />
      </g>
    </svg>
  );
}

export function GearArt({ className = '' }: { className?: string }) {
  const teeth = Array.from({ length: 8 });
  return (
    <svg viewBox="0 0 180 150" className={className} aria-hidden>
      <ellipse cx="90" cy="140" rx="56" ry="6" fill={ink} opacity=".12" />
      <g transform="translate(90 74)">
        {teeth.map((_, i) => <rect key={i} x="-10" y="-58" width="20" height="24" rx="5" fill="#AEBBC6" transform={`rotate(${i * 45})`} />)}
        <circle r="44" fill="#C9D3DB" />
        <circle r="44" fill="#E3E9EE" transform="translate(-3 -3)" />
        <circle r="18" fill="#2B8CEE" />
        <circle r="8" fill="#fff" />
      </g>
      <circle cx="150" cy="38" r="15" fill="#3DB64B" />
      <path d="M144 38l4 4 8-9" stroke="#fff" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function BookArt({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 150" className={className} aria-hidden>
      <ellipse cx="90" cy="140" rx="70" ry="6" fill={ink} opacity=".12" />
      <path d="M20 40c24-10 48-10 70 4v90c-22-14-46-14-70-4z" fill="#fff" />
      <path d="M160 40c-24-10-48-10-70 4v90c22-14 46-14 70-4z" fill="#F3F7F9" />
      <path d="M20 130c24-10 48-10 70 4 22-14 46-14 70-4v6c-24-10-48-10-70 4-22-14-46-14-70-4z" fill="#2A9236" />
      {[60, 74, 88].map((y) => <rect key={y} x="32" y={y} width="46" height="5" rx="2.5" fill="#DCE6EE" />)}
      <path d="M126 58c-9-6-13-10-13-15a6.5 6.5 0 0 1 13-3 6.5 6.5 0 0 1 13 3c0 5-4 9-13 15z" fill="#FF5B60" />
      <path d="M104 80l40 0M104 92h30" stroke="#DCE6EE" strokeWidth="5" strokeLinecap="round" />
      <circle cx="150" cy="22" r="10" fill="#FFC530" />
    </svg>
  );
}

export function AssistantArt({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 150" className={className} aria-hidden>
      <ellipse cx="90" cy="140" rx="60" ry="6" fill={ink} opacity=".12" />
      <path d="M28 30a16 16 0 0 1 16-16h92a16 16 0 0 1 16 16v54a16 16 0 0 1-16 16H92l-24 22v-22H44a16 16 0 0 1-16-16z" fill="#6C4ED6" transform="translate(4 5)" />
      <path d="M28 30a16 16 0 0 1 16-16h92a16 16 0 0 1 16 16v54a16 16 0 0 1-16 16H92l-24 22v-22H44a16 16 0 0 1-16-16z" fill="#8E6CF5" />
      <path d="M90 30l6 14 14 6-14 6-6 14-6-14-14-6 14-6z" fill="#FFC530" />
      <path d="M124 64l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#fff" />
      <path d="M54 70l2.4 5.6 5.6 2.4-5.6 2.4L54 86l-2.4-5.6L46 78l5.6-2.4z" fill="#fff" opacity=".8" />
    </svg>
  );
}

export function DocsArt({ className = '' }: { className?: string }) {
  const sheet = (x: number, y: number, r: number, accent: string) => (
    <g transform={`rotate(${r} ${x + 34} ${y + 44})`}>
      <rect x={x + 4} y={y + 5} width="68" height="88" rx="9" fill="#DCE6EE" />
      <rect x={x} y={y} width="68" height="88" rx="9" fill="#fff" />
      <path d={`M${x + 48} ${y}h11a9 9 0 0 1 9 9v11h-14a6 6 0 0 1-6-6z`} fill="#E3E9EE" />
      <rect x={x + 10} y={y + 14} width="26" height="9" rx="4" fill={accent} />
      {[34, 46, 58, 70].map((l) => <rect key={l} x={x + 10} y={y + l} width={l === 70 ? 30 : 48} height="5" rx="2.5" fill="#E3E9EE" />)}
    </g>
  );
  return (
    <svg viewBox="0 0 180 150" className={className} aria-hidden>
      <ellipse cx="92" cy="140" rx="66" ry="6" fill={ink} opacity=".12" />
      {sheet(20, 34, -12, '#FFC530')}
      {sheet(90, 34, 10, '#FF5B60')}
      {sheet(56, 22, 0, '#2B8CEE')}
      <circle cx="122" cy="118" r="18" fill="#3DB64B" />
      <path d="M122 108v16M115 118l7 7 7-7" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
