'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { CheckIcon, MapPinIcon, QrCodeIcon, ArrowUpRightIcon } from '@heroicons/react/24/outline';
import HealthPass from '@/components/brand/HealthPass';
import { Mark } from '@/components/brand/Mark';
import Zellige from '@/components/brand/Zellige';
import { patient, nextVisit, medicines, peakFlow, personalBest, access } from '@/lib/demo';

const DAY_START = 6, DAY_END = 23;
const toPct = (h: number) => ((h - DAY_START) / (DAY_END - DAY_START)) * 100;
const hm = (t: string) => { const [h, m] = t.split(':').map(Number); return h + m / 60; };

// One line for the whole day: medicines placed at their time, the record opening, and where "now" is.
function DayTrack() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => { const d = new Date(); setNow(Math.min(Math.max(d.getHours() + d.getMinutes() / 60, DAY_START), DAY_END)); }, []);
  const events = [
    { t: '06:10', label: 'Salbutamol', sub: 'Rescue puff', kind: 'rescue' as const },
    { t: '07:04', label: 'Levothyroxine', sub: 'Taken', kind: 'taken' as const },
    { t: '08:41', label: 'Vitamin D3', sub: 'Taken', kind: 'taken' as const },
    { t: '10:42', label: 'Dr. Benali', sub: 'Opened your record', kind: 'scan' as const },
    { t: '21:00', label: 'Budesonide', sub: 'Due tonight', kind: 'due' as const },
  ];
  return (
    <div className="relative">
      <div className="relative h-[120px]">
        {/* track */}
        <div className="absolute inset-x-0 top-[58px] h-[6px] rounded-full bg-[var(--hair)]" />
        {now !== null && <div className="absolute left-0 top-[58px] h-[6px] rounded-full bg-[var(--jade)]" style={{ width: `${toPct(now)}%` }} />}
        {now !== null && (
          <div className="absolute top-[34px] -translate-x-1/2" style={{ left: `${toPct(now)}%` }}>
            <span className="tnum block rounded-full bg-[var(--ink)] px-2 py-0.5 text-[11px] font-semibold text-white">Now</span>
            <span className="mx-auto mt-1 block h-[30px] w-px bg-[var(--ink)]" />
          </div>
        )}
        {events.map((e, i) => {
          const up = i % 2 === 0;
          const x = toPct(hm(e.t));
          const dot = e.kind === 'taken' ? 'bg-[var(--jade)] text-white' : e.kind === 'scan' ? 'bg-[var(--mint)] text-[var(--pine)]' : e.kind === 'due' ? 'bg-white ring-2 ring-[var(--jade)]' : 'bg-white border-2 border-dashed border-[var(--muted)]';
          return (
            <div key={e.t} className="absolute -translate-x-1/2" style={{ left: `${x}%`, top: 0, height: '100%' }}>
              <span className={`absolute left-1/2 top-[52px] grid h-[18px] w-[18px] -translate-x-1/2 place-items-center rounded-full ${dot}`}>
                {e.kind === 'taken' && <CheckIcon className="h-3 w-3" strokeWidth={3} />}
                {e.kind === 'scan' && <Mark size={11} />}
              </span>
              <div className={`absolute left-1/2 w-[120px] -translate-x-1/2 text-center ${up ? 'top-0' : 'top-[78px]'}`}>
                <p className="text-[12.5px] font-semibold leading-tight">{e.label}</p>
                <p className="tnum text-[11.5px] leading-tight text-[var(--muted)]">{e.t}, {e.sub.toLowerCase()}</p>
              </div>
            </div>
          );
        })}
      </div>
      <div className="tnum mt-2 flex justify-between text-[11px] text-[var(--muted)]">
        {['06:00', '10:00', '14:00', '18:00', '22:00'].map((t) => <span key={t}>{t}</span>)}
      </div>
    </div>
  );
}

function PeakFlowChart() {
  const W = 640, H = 190, pad = { l: 36, r: 12, t: 16, b: 26 };
  const min = 340, max = 480;
  const x = (i: number) => pad.l + (i * (W - pad.l - pad.r)) / (peakFlow.length - 1);
  const y = (v: number) => pad.t + ((max - v) * (H - pad.t - pad.b)) / (max - min);
  const line = peakFlow.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const area = `${line} L${x(peakFlow.length - 1)},${H - pad.b} L${x(0)},${H - pad.b} Z`;
  const green = personalBest * 0.8;
  const last = peakFlow.length - 1;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Morning peak flow over the last 14 days, between 389 and 446 litres per minute">
      <defs>
        <linearGradient id="pf2" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#12805F" stopOpacity=".28" />
          <stop offset="1" stopColor="#12805F" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x={pad.l} y={y(green)} width={W - pad.l - pad.r} height={y(min) - y(green)} fill="#F2B544" opacity=".1" />
      <text x={pad.l + 8} y={y(min) - 8} fontSize="11" fill="#9A6B12">Yellow zone, below {Math.round(green)}</text>
      {[360, 400, 440].map((v) => (
        <g key={v}>
          <line x1={pad.l} x2={W - pad.r} y1={y(v)} y2={y(v)} stroke="#E1E6E2" />
          <text x={pad.l - 8} y={y(v) + 4} textAnchor="end" className="tnum" fontSize="11" fill="#6B7773">{v}</text>
        </g>
      ))}
      <line x1={pad.l} x2={W - pad.r} y1={y(personalBest)} y2={y(personalBest)} stroke="#0A3328" strokeDasharray="3 4" />
      <text x={W - pad.r} y={y(personalBest) - 6} textAnchor="end" fontSize="11" fontWeight="600" fill="#0A3328">Your best, {personalBest}</text>
      <path d={area} fill="url(#pf2)" />
      <path d={line} fill="none" stroke="#12805F" strokeWidth="2.75" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={x(4)} cy={y(peakFlow[4])} r="4" fill="#fff" stroke="#D9473A" strokeWidth="2.25" />
      <text x={x(4)} y={y(peakFlow[4]) + 19} textAnchor="middle" fontSize="11" fontWeight="600" fill="#B23A30">Cold, 9 Dec</text>
      <circle cx={x(last)} cy={y(peakFlow[last])} r="9" fill="#12805F" opacity=".18" />
      <circle cx={x(last)} cy={y(peakFlow[last])} r="5" fill="#12805F" stroke="#fff" strokeWidth="2" />
      {['5 Dec', '11 Dec', '18 Dec'].map((d, i) => (
        <text key={d} x={[x(0), x(6), x(last)][i]} y={H - 6} textAnchor={i === 0 ? 'start' : i === 2 ? 'end' : 'middle'} fontSize="11" fill="#6B7773">{d}</text>
      ))}
    </svg>
  );
}

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
}

export default function DashboardHome() {
  const week = peakFlow.slice(-7);
  const avg = Math.round(week.reduce((a, b) => a + b, 0) / week.length);
  const pct = Math.round((avg / personalBest) * 100);
  const [today, setToday] = useState('');
  const [hello, setHello] = useState('Hello');
  useEffect(() => {
    setToday(new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }));
    setHello(greeting());
  }, []);
  const taken = medicines.filter((m) => m.state === 'taken').length;

  return (
    <div className="space-y-6">
      {/* Greeting and the day at a glance */}
      <section className="overflow-hidden rounded-[28px] border border-[var(--hair)] bg-white">
        <div className="flex flex-wrap items-end justify-between gap-4 px-6 pt-6 sm:px-8 sm:pt-8">
          <div>
            <p className="text-[14px] text-[var(--muted)]">{today}</p>
            <h2 className="font-display mt-1 text-[38px] font-bold leading-[0.98] tracking-[-0.05em] sm:text-[52px]">{hello}, {patient.first}.</h2>
            <p className="mt-3 max-w-[52ch] text-[15px] text-[var(--ink-2)]">{taken} of 3 medicines taken. Dr. Benali opened your record this morning, and your budesonide is due at 21:00.</p>
          </div>
          <Link href="/dashboard/qr-code" className="inline-flex h-12 items-center gap-2 rounded-full bg-[var(--pine)] pl-4 pr-5 text-[15px] font-semibold text-white shadow-[0_10px_24px_-12px_rgba(10,51,40,.8)] hover:bg-[var(--pine-2)]">
            <QrCodeIcon className="h-5 w-5 text-[var(--mint)]" /> Show my pass
          </Link>
        </div>
        <div className="mt-6 overflow-x-auto border-t border-[var(--hair)] bg-[#F7F9F6] px-6 py-6 sm:px-8">
          <div className="min-w-[640px] px-8 sm:px-0"><DayTrack /></div>
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0 space-y-6">
          {/* Next visit */}
          <section className="grain relative overflow-hidden rounded-[28px] bg-[var(--pine)] p-6 text-white sm:p-8" aria-label="Next visit">
            <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 text-[var(--mint)]" style={{ maskImage: 'linear-gradient(90deg,transparent,#000)', WebkitMaskImage: 'linear-gradient(90deg,transparent,#000)' }}><Zellige size={48} opacity={0.12} /></div>
            <div className="relative z-[2] flex flex-col gap-6 sm:flex-row sm:items-center">
              <div className="flex h-[112px] w-[100px] shrink-0 flex-col items-center justify-center rounded-[20px] bg-[var(--saffron)] text-[var(--pine)]">
                <span className="text-[13px] font-semibold">{nextVisit.month}</span>
                <span className="font-display tnum text-[48px] font-bold leading-[0.9] tracking-[-0.05em]">{nextVisit.date}</span>
                <span className="text-[13px] font-medium">{nextVisit.day}, {nextVisit.time}</span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-medium text-[var(--mint)]">Next visit, in 4 days</p>
                <p className="font-display mt-1 text-[26px] font-bold leading-[1.05] tracking-[-0.035em] sm:text-[30px]">{nextVisit.reason} with {nextVisit.doctor}</p>
                <p className="mt-2 flex items-center gap-1.5 text-[14px] text-white/70"><MapPinIcon className="h-4 w-4" />{nextVisit.role}, {nextVisit.place}</p>
              </div>
            </div>
            <div className="relative z-[2] mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
              <button className="h-10 rounded-full bg-white px-4 text-[14px] font-semibold text-[var(--pine)] hover:bg-[var(--mint)]">Get directions</button>
              <button className="h-10 rounded-full bg-white/10 px-4 text-[14px] font-medium hover:bg-white/15">Move visit</button>
              <p className="ml-auto self-center text-[13px] text-white/60">Dr. Tazi can see your asthma notes until 31 Dec</p>
            </div>
          </section>

          {/* Peak flow */}
          <section className="rounded-[28px] border border-[var(--hair)] bg-white p-6 sm:p-8" aria-labelledby="pf-title">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 id="pf-title" className="font-display text-[22px] font-bold tracking-[-0.03em]">Morning peak flow</h3>
                <p className="mt-1 max-w-[46ch] text-[14px] text-[var(--ink-2)]">Back in your green zone after the cold on 9 December. This week averages {avg} L/min, {pct}% of your best.</p>
              </div>
              <div className="text-right">
                <p className="font-display tnum text-[44px] font-bold leading-none tracking-[-0.05em]">{peakFlow[peakFlow.length - 1]}</p>
                <p className="text-[13px] text-[var(--muted)]">L/min this morning</p>
              </div>
            </div>
            <div className="mt-5"><PeakFlowChart /></div>
          </section>
        </div>

        <div className="space-y-6">
          <HealthPass />

          <section className="rounded-[28px] border border-[var(--hair)] bg-white" aria-labelledby="access">
            <div className="flex items-start justify-between gap-3 px-6 pt-6">
              <div>
                <h3 id="access" className="font-display text-[20px] font-bold tracking-[-0.03em]">Who can see your record</h3>
                <p className="mt-1 text-[13px] text-[var(--muted)]">Every scan asks you first.</p>
              </div>
              <Link href="/dashboard/doctors" className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[var(--hair)] text-[var(--ink-2)] hover:border-[var(--ink-2)]" aria-label="Manage access"><ArrowUpRightIcon className="h-4 w-4" /></Link>
            </div>
            <ul className="mt-4 pb-2">
              {access.map((a, i) => (
                <li key={a.who} className="flex items-center gap-3 border-t border-[var(--hair)] px-6 py-4">
                  <span className={`relative grid h-10 w-10 shrink-0 place-items-center rounded-full text-[13px] font-bold ${['bg-[var(--pine)] text-[var(--mint)]', 'bg-[var(--saffron)] text-[var(--pine)]', 'bg-[#E4EEE9] text-[var(--pine)]'][i]}`}>
                    {a.who.replace('Dr. ', '').split(' ').map((w) => w[0]).join('').slice(0, 2)}
                    {a.live && <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-white bg-[var(--mint)]" aria-label="Viewing now" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[14px] font-semibold">{a.who}</p>
                    <p className="truncate text-[12.5px] text-[var(--muted)]">{a.scope}, {a.until.toLowerCase()}</p>
                  </div>
                  <button className="shrink-0 rounded-full px-2.5 py-1 text-[12.5px] font-semibold text-[var(--clay)] hover:bg-[var(--clay-soft)]">Remove</button>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
