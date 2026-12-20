// Flat, two-tone icons drawn for WaslMed. Each has a lighter top highlight and a darker base,
// so they sit with the chunky buttons and the mascot.
type P = { className?: string };

export function IcToday({ className = 'h-8 w-8' }: P) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path d="M5 14.5 16 5l11 9.5V27a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z" fill="#FFC530" />
      <path d="M5 24h22v3a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z" fill="#E0A200" />
      <path d="M2.5 15.5 16 4l13.5 11.5" stroke="#FF5B60" strokeWidth="3.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="12.5" y="18" width="7" height="11" rx="2" fill="#B5530E" />
    </svg>
  );
}

export function IcPass({ className = 'h-8 w-8' }: P) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect x="3" y="4" width="26" height="25" rx="6" fill="#1A6CC2" />
      <rect x="3" y="3" width="26" height="23" rx="6" fill="#2B8CEE" />
      <g fill="#fff">
        <rect x="8" y="8" width="6" height="6" rx="1.5" />
        <rect x="18" y="8" width="6" height="6" rx="1.5" />
        <rect x="8" y="16" width="6" height="6" rx="1.5" />
        <rect x="18" y="16" width="2.6" height="2.6" rx=".8" />
        <rect x="21.4" y="19.4" width="2.6" height="2.6" rx=".8" />
      </g>
    </svg>
  );
}

export function IcRecord({ className = 'h-8 w-8' }: P) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path d="M3 9a3 3 0 0 1 3-3h6l3 3h11a3 3 0 0 1 3 3v13a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z" fill="#E0A200" />
      <rect x="7" y="8" width="18" height="12" rx="2" fill="#fff" />
      <path d="M10 12h12M10 15.5h8" stroke="#C9D3DB" strokeWidth="2" strokeLinecap="round" />
      <path d="M3 14a3 3 0 0 1 3-3h20a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z" fill="#FFC530" />
    </svg>
  );
}

export function IcVisits({ className = 'h-8 w-8' }: P) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect x="4" y="6" width="24" height="23" rx="5" fill="#D9E2E9" />
      <rect x="4" y="5" width="24" height="22" rx="5" fill="#fff" stroke="#E3E9EE" strokeWidth="1.5" />
      <path d="M4 10a5 5 0 0 1 5-5h14a5 5 0 0 1 5 5v1H4z" fill="#FF5B60" />
      <rect x="9" y="2.5" width="3" height="6" rx="1.5" fill="#D93A40" />
      <rect x="20" y="2.5" width="3" height="6" rx="1.5" fill="#D93A40" />
      <circle cx="11" cy="17" r="2" fill="#C9D3DB" />
      <circle cx="16" cy="17" r="2" fill="#C9D3DB" />
      <circle cx="21" cy="17" r="2.4" fill="#2B8CEE" />
      <circle cx="11" cy="22" r="2" fill="#C9D3DB" />
      <circle cx="16" cy="22" r="2" fill="#C9D3DB" />
    </svg>
  );
}

export function IcPill({ className = 'h-8 w-8' }: P) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <g transform="rotate(-45 16 16)">
        <rect x="4" y="10" width="24" height="12" rx="6" fill="#fff" stroke="#E3E9EE" strokeWidth="1.5" />
        <path d="M10 10h6v12h-6a6 6 0 0 1 0-12z" fill="#3DB64B" />
        <path d="M10 18h6v4h-6a6 6 0 0 1-5.6-4z" fill="#2A9236" />
        <rect x="7" y="12.5" width="6" height="2" rx="1" fill="#fff" opacity=".5" />
      </g>
    </svg>
  );
}

export function IcDoctor({ className = 'h-8 w-8' }: P) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <circle cx="16" cy="17" r="13" fill="#2A9236" />
      <circle cx="16" cy="15.5" r="13" fill="#3DB64B" />
      <path d="M13.5 8.5h5v4.5H23v5h-4.5v4.5h-5V18H9v-5h4.5z" fill="#fff" />
    </svg>
  );
}

export function IcChat({ className = 'h-8 w-8' }: P) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path d="M4 10a6 6 0 0 1 6-6h12a6 6 0 0 1 6 6v7a6 6 0 0 1-6 6h-8l-6 5v-5.4A6 6 0 0 1 4 17z" fill="#2B8CEE" />
      <circle cx="11" cy="13.5" r="2" fill="#fff" />
      <circle cx="16" cy="13.5" r="2" fill="#fff" />
      <circle cx="21" cy="13.5" r="2" fill="#fff" />
    </svg>
  );
}

export function IcFlame({ className = 'h-7 w-7', off = false }: P & { off?: boolean }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path d="M16 30c-6.6 0-11-4.4-11-10.2 0-5 3.4-8.3 5.6-11.4.6 2.4 1.8 3.8 3.4 4.6C14 8 15.8 4.2 19.4 2c-.6 4.6 7.6 8.8 7.6 17.8C27 25.6 22.6 30 16 30z" fill={off ? '#E3E9EE' : '#FF9F1C'} />
      <path d="M16 30c-3.6 0-6-2.4-6-5.8 0-3.4 2.8-5.4 4.4-7.8.4 2 1.6 3 2.8 3.4.4-1.8 1.4-3.4 2.8-4.4.2 3 2.2 4.6 2.2 8.8 0 3.4-2.4 5.8-6.2 5.8z" fill={off ? '#C9D3DB' : '#FFC530'} />
    </svg>
  );
}

export function IcDrop({ className = 'h-7 w-7' }: P) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path d="M16 3c5 6.4 10 11.4 10 17a10 10 0 0 1-20 0C6 14.4 11 9.4 16 3z" fill="#FF5B60" />
      <path d="M11 19.5c0-2.4 1.6-4.6 3-6.4" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity=".55" />
      <text x="16" y="25" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#fff" fontFamily="var(--font-ui)">O+</text>
    </svg>
  );
}

export function IcLung({ className = 'h-7 w-7' }: P) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path d="M14 8v8c0 7-2 12-7 12-3 0-4-3-4-7 0-6 3-12 7-13 2-.4 4 .2 4 0z" fill="#2B8CEE" />
      <path d="M18 8v8c0 7 2 12 7 12 3 0 4-3 4-7 0-6-3-12-7-13-2-.4-4 .2-4 0z" fill="#2B8CEE" />
      <path d="M16 3v12m0 0-3.5 3.5M16 15l3.5 3.5" stroke="#1A6CC2" strokeWidth="2.6" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function IcCheck({ className = 'h-7 w-7' }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M5 12.5 10 17l9-10" stroke="currentColor" strokeWidth="3.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IcLock({ className = 'h-7 w-7' }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <rect x="4.5" y="10" width="15" height="11" rx="3" fill="currentColor" />
      <path d="M8 10V8a4 4 0 0 1 8 0v2" stroke="currentColor" strokeWidth="2.6" fill="none" />
    </svg>
  );
}

export function IcBell({ className = 'h-6 w-6' }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M12 3a6 6 0 0 0-6 6v4l-1.6 3.2A1 1 0 0 0 5.3 18h13.4a1 1 0 0 0 .9-1.8L18 13V9a6 6 0 0 0-6-6z" fill="#FFC530" />
      <path d="M9.5 19.5a2.6 2.6 0 0 0 5 0z" fill="#E0A200" />
    </svg>
  );
}
