'use client';

import QRCode from 'react-qr-code';
import { Mark } from './Mark';
import { patient } from '@/lib/demo';

// The signature object of WaslMed: a wallet-style pass the patient shows at a clinic.
// A doctor scans it and sees what the patient chose to share, nothing more.
export default function HealthPass({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className="grain relative overflow-hidden rounded-[22px] text-white shadow-[0_1px_0_rgba(255,255,255,.12)_inset,0_24px_48px_-24px_rgba(7,46,37,.55),0_2px_6px_rgba(7,46,37,.18)]"
      style={{ background: 'radial-gradient(120% 90% at 0% 0%, #157A5E 0%, #0B4A3A 52%, #072E25 100%)' }}
    >
      {/* Fine guilloche lines, like the security print on an ID card */}
      <svg className="pointer-events-none absolute -right-24 -top-24 h-[340px] w-[340px] opacity-[.16]" viewBox="0 0 200 200" aria-hidden="true">
        {Array.from({ length: 14 }).map((_, i) => (
          <circle key={i} cx="100" cy="100" r={20 + i * 6} fill="none" stroke="#9FF0CB" strokeWidth=".5" />
        ))}
      </svg>

      <div className={`relative z-[2] ${compact ? 'p-5' : 'p-6'}`}>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-[13px] font-medium text-white/80">
            <Mark size={20} className="text-[#9FF0CB]" />
            Health pass
          </span>
          <span lang="ar" className="font-arabic text-[14px] text-white/55">وصل</span>
        </div>

        <div className="mt-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-[12px] text-white/55">Patient</p>
            <p className="mt-0.5 text-[22px] font-semibold leading-tight tracking-[-0.02em]">{patient.name}</p>
            <p className="mt-1 text-[13px] text-white/60">Born {patient.born}</p>
          </div>
          <div className="text-right">
            <p className="text-[12px] text-white/55">Blood</p>
            <p className="tnum text-[28px] font-semibold leading-none tracking-[-0.03em]">{patient.blood}</p>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2 rounded-xl bg-[#D2483C]/95 px-3 py-2 text-[13px] font-medium">
          <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495ZM10 6a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0v-3.5A.75.75 0 0 1 10 6Zm0 9a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" clipRule="evenodd" /></svg>
          Allergic to {patient.allergies[0].name.toLowerCase()}, severe
        </div>

        <div className="mt-5 flex items-center gap-4">
          <div className="rounded-xl bg-white p-2.5">
            <QRCode value={`https://waslmed.app/p/${patient.record.replace(/ /g, '')}`} size={compact ? 84 : 104} fgColor="#0B2A22" bgColor="#FFFFFF" />
          </div>
          <div className="min-w-0">
            <p className="text-[12px] text-white/55">Record</p>
            <p className="tnum mt-0.5 text-[15px] font-medium tracking-[0.04em]">{patient.record}</p>
            <p className="mt-3 flex items-center gap-1.5 text-[12px] text-white/65">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3DDC97] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#3DDC97]" />
              </span>
              New code every 60 seconds
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
