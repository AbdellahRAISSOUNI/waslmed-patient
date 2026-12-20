'use client';

import Link from 'next/link';
import { ReactNode, useEffect } from 'react';

export type Tone = 'leaf' | 'sky' | 'sun' | 'berry' | 'grape';
export const tones: Record<Tone, { bg: string; edge: string; soft: string; ink: string }> = {
  leaf: { bg: 'var(--leaf)', edge: 'var(--leaf-dark)', soft: 'var(--leaf-soft)', ink: 'var(--leaf-dark)' },
  sky: { bg: 'var(--sky)', edge: 'var(--sky-dark)', soft: 'var(--sky-soft)', ink: 'var(--sky-dark)' },
  sun: { bg: '#FFB31A', edge: '#D98E00', soft: '#FFF4DA', ink: '#A86A00' },
  berry: { bg: 'var(--berry)', edge: 'var(--berry-dark)', soft: '#FFE8E9', ink: 'var(--berry-dark)' },
  grape: { bg: 'var(--grape)', edge: 'var(--grape-dark)', soft: 'var(--grape-soft)', ink: 'var(--grape-dark)' },
};

// The coloured header at the top of each page: what the page is, one line, and its drawing.
export function PageHead({ tone, title, sub, art, children }: { tone: Tone; title: string; sub: string; art: ReactNode; children?: ReactNode }) {
  const t = tones[tone];
  return (
    <header className="relative overflow-hidden rounded-[26px] px-6 py-6 text-white sm:px-8 sm:py-7" style={{ background: t.bg, boxShadow: `0 6px 0 ${t.edge}` }}>
      <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        <circle cx="88%" cy="50%" r="130" fill="#fff" opacity=".10" />
        <circle cx="88%" cy="50%" r="90" fill="#fff" opacity=".10" />
      </svg>
      <div className="pointer-events-none absolute -bottom-2 right-3 hidden w-[200px] sm:block">{art}</div>
      <div className="relative max-w-[560px] sm:pr-[200px] md:pr-0">
        <h1 className="text-[28px] font-black leading-[1.05] tracking-[-0.03em] text-balance sm:text-[34px]">{title}</h1>
        <p className="mt-2 text-[15px] font-bold leading-snug text-white/90 text-pretty">{sub}</p>
        {children && <div className="mt-4 flex flex-wrap gap-2.5">{children}</div>}
      </div>
    </header>
  );
}

export function HeadButton({ onClick, href, children, edge }: { onClick?: () => void; href?: string; children: ReactNode; edge: string }) {
  const cls = 'btn3d border-2 border-white/40 px-4 py-2.5 text-[14px] text-white';
  const style = { background: 'rgba(255,255,255,.16)', ['--edge' as string]: edge };
  return href ? <Link href={href} className={cls} style={style}>{children}</Link> : <button onClick={onClick} className={cls} style={style}>{children}</button>;
}

export function Card({ children, className = '', pad = 'p-5' }: { children: ReactNode; className?: string; pad?: string }) {
  return <section className={`chunk ${pad} ${className}`}>{children}</section>;
}

export function CardTitle({ children, aside }: { children: ReactNode; aside?: ReactNode }) {
  return (
    <div className="mb-3 flex items-center justify-between gap-3">
      <h2 className="text-[17px] font-black tracking-[-0.01em]">{children}</h2>
      {aside}
    </div>
  );
}

export function Tag({ tone = 'leaf', children }: { tone?: Tone | 'gray'; children: ReactNode }) {
  const t = tone === 'gray' ? { soft: '#EEF2F5', ink: 'var(--ink-2)' } : tones[tone];
  return <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[12.5px] font-black" style={{ background: t.soft, color: t.ink }}>{children}</span>;
}

export function Avatar({ name, color, size = 44 }: { name: string; color: string; size?: number }) {
  const initials = name.replace(/^(Dr\.|Pharmacie)\s+/, '').split(' ').map((w) => w[0]).join('').slice(0, 2);
  return (
    <span className="grid shrink-0 place-items-center rounded-full font-black text-white" style={{ background: color, width: size, height: size, fontSize: size * 0.32 }}>
      {initials}
    </span>
  );
}

// Segmented tabs in the chunky style, used to filter lists.
export function Tabs<T extends string>({ value, onChange, items }: { value: T; onChange: (v: T) => void; items: { v: T; label: string; count?: number }[] }) {
  return (
    <div role="tablist" className="inline-flex gap-1 rounded-[16px] border-2 border-[var(--hair)] bg-[var(--soft)] p-1">
      {items.map((i) => (
        <button
          key={i.v}
          role="tab"
          aria-selected={value === i.v}
          onClick={() => onChange(i.v)}
          className={`flex items-center gap-1.5 rounded-[12px] px-3.5 py-2 text-[14px] font-extrabold transition-colors ${value === i.v ? 'bg-white text-[var(--ink)] shadow-[0_3px_0_var(--hair)]' : 'text-[var(--muted)] hover:text-[var(--ink)]'}`}
        >
          {i.label}
          {i.count !== undefined && <span className="tnum text-[12px] opacity-70">{i.count}</span>}
        </button>
      ))}
    </div>
  );
}

// A bottom sheet on phones, a centred dialog on larger screens.
export function Sheet({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-[rgba(29,43,54,.45)] sm:items-center" onClick={onClose}>
      <div role="dialog" aria-modal aria-label={title} className="max-h-[90vh] w-full overflow-y-auto rounded-t-[28px] bg-white p-6 sm:max-w-[520px] sm:rounded-[28px]" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-[22px] font-black tracking-[-0.02em]">{title}</h2>
          <button onClick={onClose} aria-label="Close" className="grid h-10 w-10 place-items-center rounded-full bg-[var(--soft)] text-[20px] font-black text-[var(--muted)]">×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Field({ label, value, onChange, placeholder, type = 'text' }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13.5px] font-extrabold text-[var(--ink-2)]">{label}</span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-[14px] border-2 border-[var(--hair)] bg-white px-3.5 py-3 text-[15px] font-bold outline-none placeholder:text-[#A8B3BC] focus:border-[var(--sky)]"
      />
    </label>
  );
}

export function Empty({ title, sub, action }: { title: string; sub: string; action?: ReactNode }) {
  return (
    <div className="rounded-[22px] border-2 border-dashed border-[var(--hair)] px-6 py-10 text-center">
      <p className="text-[17px] font-black">{title}</p>
      <p className="mx-auto mt-1 max-w-[340px] text-[14px] font-bold text-[var(--muted)]">{sub}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
