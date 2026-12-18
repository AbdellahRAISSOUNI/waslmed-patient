'use client';

import QRCode from 'react-qr-code';
import { Mark } from './Mark';
import Zellige from './Zellige';
import { patient } from '@/lib/demo';

// The signature object of WaslMed: a wallet-style pass the patient shows at a clinic.
// A doctor scans it and sees what the patient chose to share, nothing more.
export default function HealthPass({ compact = false, className = '' }: { compact?: boolean; className?: string }) {
  return (
    <div
      className={`grain relative overflow-hidden rounded-[26px] text-white shadow-[0_1px_0_rgba(255,255,255,.14)_inset,0_30px_60px_-28px_rgba(7,41,32,.7),0_2px_8px_rgba(7,41,32,.2)] ${className}`}
      style={{ background: 'linear-gradient(160deg, #14614B 0%, #0A3328 46%, #062119 100%)' }}
    >
      {/* Zellige band along the top, fading out: the security print of the pass */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[150px] text-[#6FF2B8]" style={{ maskImage: 'linear-gradient(180deg,#000 0%,transparent 100%)', WebkitMaskImage: 'linear-gradient(180deg,#000 0%,transparent 100%)' }}>
        <Zellige size={44} opacity={0.13} />
      </div>

      <div className={`relative z-[2] ${compact ? 'p-4' : 'p-6 sm:p-7'}`}>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 rounded-full bg-black/25 py-1 pl-1.5 pr-3 text-[12px] font-medium text-white/85 backdrop-blur">
            <Mark size={18} className="text-[var(--mint)]" />
            Health pass
          </span>
          <span lang="ar" className="font-arabic text-[15px] text-white/55">بطاقة وصل</span>
        </div>

        <div className="mt-7 flex items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[12px] text-white/50">Patient</p>
            <p className="font-display mt-1 text-[26px] font-bold leading-[1] tracking-[-0.04em]">{patient.name}</p>
            <p className="mt-2 text-[13px] text-white/60">Born {patient.born}</p>
          </div>
          <div className="shrink-0 rounded-2xl border border-white/15 bg-white/[.06] px-3 py-2 text-center">
            <p className="text-[11px] text-white/55">Blood</p>
            <p className="font-display tnum text-[30px] font-bold leading-none tracking-[-0.04em]">{patient.blood}</p>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2.5 rounded-[14px] bg-[var(--clay)] px-3.5 py-2.5 text-[13px] font-semibold shadow-[0_8px_20px_-10px_rgba(217,71,58,.8)]">
          <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495ZM10 6a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0v-3.5A.75.75 0 0 1 10 6Zm0 9a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" clipRule="evenodd" /></svg>
          Severe allergy: {patient.allergies[0].name.toLowerCase()}
        </div>

        <div className={`mt-5 flex items-center rounded-[18px] bg-white/[.06] p-3 ring-1 ring-white/10 ${compact ? 'gap-3' : 'gap-4'}`}>
          <div className="relative rounded-[12px] bg-white p-2.5">
            <QRCode value={`https://waslmed.app/p/${patient.record.replace(/ /g, '')}`} size={compact ? 76 : 100} fgColor="#0A3328" bgColor="#FFFFFF" />
            <span className="absolute left-1/2 top-1/2 grid h-7 w-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-md bg-white"><Mark size={20} className="text-[var(--jade)]" /></span>
          </div>
          <div className="min-w-0">
            <p className="text-[11px] text-white/50">Record</p>
            <p className={`tnum mt-0.5 whitespace-nowrap font-semibold ${compact ? 'text-[13px] tracking-[0.03em]' : 'text-[15px] tracking-[0.06em]'}`}>{patient.record}</p>
            <p className={`mt-3 flex items-center gap-1.5 text-white/70 ${compact ? 'text-[11px]' : 'text-[12px]'}`}>
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--mint)] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--mint)]" />
              </span>
              {compact ? 'Refreshes every 60 s' : 'New code every 60 seconds'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
