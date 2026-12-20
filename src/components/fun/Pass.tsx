'use client';

import QRCode from 'react-qr-code';
import { MarkTile } from '@/components/brand/Mark';
import { patient } from '@/lib/demo';

// The health pass a patient shows at the clinic. Green like the logo, with a pressable edge.
export default function Pass({ compact = false, className = '', value = 'https://waslmed.app/p/WSL01934471', name = patient.name, size }: { compact?: boolean; className?: string; value?: string; name?: string; size?: number }) {
  return (
    <div
      className={`relative overflow-hidden rounded-[26px] bg-[var(--leaf)] text-white ${compact ? 'p-4' : 'p-5'} ${className}`}
      style={{ boxShadow: '0 6px 0 var(--leaf-dark)' }}
    >
      {/* big soft heartbeat in the background */}
      <svg viewBox="0 0 300 120" className="pointer-events-none absolute -right-6 top-[78px] w-[115%] opacity-[.14]" aria-hidden>
        <path d="M0 70h80l14-26 20 56 18-36 16 48 26-104 16 62h110" stroke="#fff" strokeWidth="12" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      <div className="relative flex items-start justify-between gap-3">
        <div>
          <p className={`font-extrabold text-white/80 ${compact ? 'text-[12px]' : 'text-[13px]'}`}>Health pass</p>
          <p className={`font-black leading-tight tracking-[-0.02em] ${compact ? 'text-[20px]' : 'text-[24px]'}`}>{name}</p>
        </div>
        <span className="font-arabic text-[15px] font-semibold text-white/75">بطاقة وصل</span>
      </div>

      <div className="relative mt-3 flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[13px] font-extrabold text-[var(--berry-dark)]">
          <span className="h-2 w-2 rounded-full bg-[var(--berry)]" />
          Penicillin allergy
        </span>
        <span className="inline-flex items-center rounded-full bg-white/20 px-3 py-1 text-[13px] font-extrabold">Blood {patient.blood}</span>
      </div>

      <div className={`relative mt-4 flex items-center gap-4 rounded-[20px] bg-white ${compact ? 'p-3' : 'p-3.5'} text-[var(--ink)]`}>
        <div className="relative shrink-0">
          <QRCode value={value} size={size ?? (compact ? 84 : 104)} fgColor="#1D2B36" level="H" />
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[10px] bg-white p-[3px]">
            <MarkTile className={compact ? 'h-6 w-6' : 'h-7 w-7'} />
          </span>
        </div>
        <div className="min-w-0">
          <p className="text-[12px] font-bold text-[var(--muted)]">Record</p>
          <p className={`tnum whitespace-nowrap font-black tracking-[0.02em] ${compact ? 'text-[15px]' : 'text-[17px]'}`}>{patient.record}</p>
          <p className="mt-1.5 inline-flex items-center gap-1.5 text-[12px] font-bold text-[var(--leaf-dark)]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--leaf)]" />
            New code every minute
          </p>
        </div>
      </div>
    </div>
  );
}
