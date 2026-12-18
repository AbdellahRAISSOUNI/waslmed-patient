'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { CheckIcon, MapPinIcon, QrCodeIcon } from '@heroicons/react/24/outline';
import HealthPass from '@/components/brand/HealthPass';
import { patient, nextVisit, medicines, peakFlow, personalBest, access } from '@/lib/demo';

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
}

function PeakFlowChart() {
  const W = 640, H = 180, pad = { l: 36, r: 12, t: 14, b: 26 };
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
        <linearGradient id="pf" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#0F7B5F" stopOpacity=".16" />
          <stop offset="1" stopColor="#0F7B5F" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Green zone: 80% of personal best and above */}
      <rect x={pad.l} y={y(max)} width={W - pad.l - pad.r} height={y(green) - y(max)} fill="#E7F2EE" opacity=".55" />
      {[360, 400, 440].map((v) => (
        <g key={v}>
          <line x1={pad.l} x2={W - pad.r} y1={y(v)} y2={y(v)} stroke="#E3E7E4" />
          <text x={pad.l - 8} y={y(v) + 4} textAnchor="end" className="tnum" fontSize="11" fill="#6E7A76">{v}</text>
        </g>
      ))}
      <line x1={pad.l} x2={W - pad.r} y1={y(personalBest)} y2={y(personalBest)} stroke="#0B4A3A" strokeDasharray="3 4" strokeWidth="1" />
      <text x={W - pad.r} y={y(personalBest) - 6} textAnchor="end" fontSize="11" fill="#0B4A3A">Your best, {personalBest}</text>
      <path d={area} fill="url(#pf)" />
      <path d={line} fill="none" stroke="#0F7B5F" strokeWidth="2.25" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={x(4)} cy={y(peakFlow[4])} r="3.5" fill="#fff" stroke="#D2483C" strokeWidth="2" />
      <text x={x(4)} y={y(peakFlow[4]) + 18} textAnchor="middle" fontSize="11" fill="#B23A30">Cold, 9 Dec</text>
      <circle cx={x(last)} cy={y(peakFlow[last])} r="4.5" fill="#0F7B5F" stroke="#fff" strokeWidth="2" />
      {['5 Dec', '11 Dec', '18 Dec'].map((d, i) => (
        <text key={d} x={[x(0), x(6), x(last)][i]} y={H - 6} textAnchor={i === 0 ? 'start' : i === 2 ? 'end' : 'middle'} fontSize="11" fill="#6E7A76">{d}</text>
      ))}
    </svg>
  );
}

export default function DashboardHome() {
  const week = peakFlow.slice(-7);
  const avg = Math.round(week.reduce((a, b) => a + b, 0) / week.length);
  const pct = Math.round((avg / personalBest) * 100);
  const today = useMemo(() => new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }), []);
  const taken = medicines.filter((m) => m.state === 'taken').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[14px] text-[var(--muted)]">{today}</p>
          <h2 className="mt-1 text-[30px] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[36px]">{greeting()}, {patient.first}.</h2>
        </div>
        <Link href="/dashboard/qr-code" className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--ink)] px-5 text-[14px] font-medium text-white hover:bg-[var(--wasl-deep)]">
          <QrCodeIcon className="h-[18px] w-[18px]" /> Show my pass
        </Link>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="min-w-0 space-y-6">
          {/* Next visit */}
          <section className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-4 rounded-[20px] bg-[#E2EFEA] p-5 sm:flex sm:gap-5 sm:p-6" aria-label="Next visit">
            <div className="flex h-[84px] w-[72px] shrink-0 sm:h-[92px] sm:w-[84px] flex-col items-center justify-center rounded-[16px] bg-white shadow-[0_1px_2px_rgba(14,26,23,.06)]">
              <span className="text-[12px] font-medium text-[var(--clay)]">{nextVisit.month}</span>
              <span className="tnum text-[34px] font-semibold leading-none tracking-[-0.04em]">{nextVisit.date}</span>
              <span className="mt-0.5 text-[12px] text-[var(--muted)]">{nextVisit.day}</span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-medium text-[var(--wasl-deep)]">Next visit in 4 days, at {nextVisit.time}</p>
              <p className="mt-1 text-[18px] font-semibold leading-snug tracking-[-0.02em] sm:text-[20px]">{nextVisit.reason} with {nextVisit.doctor}</p>
              <p className="mt-1 flex items-center gap-1.5 text-[14px] text-[var(--ink-2)]"><MapPinIcon className="h-4 w-4 text-[var(--muted)]" />{nextVisit.role}, {nextVisit.place}</p>
            </div>
            <div className="col-span-2 flex gap-2 sm:flex-col">
              <button className="h-10 rounded-full bg-white px-4 text-[14px] font-medium text-[var(--ink)] shadow-[0_1px_2px_rgba(14,26,23,.08)] hover:bg-[var(--paper)]">Get directions</button>
              <button className="h-10 rounded-full px-4 text-[14px] font-medium text-[var(--wasl-deep)] hover:bg-white/60">Move visit</button>
            </div>
          </section>

          {/* Medicines */}
          <section className="rounded-[20px] border border-[var(--hair)] bg-white" aria-labelledby="meds">
            <div className="flex items-baseline justify-between px-5 pt-5 sm:px-6">
              <h3 id="meds" className="text-[17px] font-semibold tracking-[-0.01em]">Medicines today</h3>
              <p className="tnum text-[14px] text-[var(--muted)]">{taken} of 3 taken</p>
            </div>
            <ol className="mt-3 pb-2">
              {medicines.map((m) => (
                <li key={m.name} className="flex items-center gap-3 border-t border-[var(--hair)] px-5 py-3.5 first:border-t-0 sm:gap-4 sm:px-6">
                  <span className="tnum hidden w-[72px] shrink-0 text-[14px] text-[var(--muted)] sm:block">{m.time}</span>
                  <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full ${m.state === 'taken' ? 'bg-[var(--wasl)] text-white' : m.state === 'due' ? 'border-2 border-[var(--wasl)]' : 'border border-dashed border-[var(--muted)]'}`}>
                    {m.state === 'taken' && <CheckIcon className="h-4 w-4" strokeWidth={2.5} />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[15px] font-medium">{m.name} <span className="font-normal text-[var(--muted)]">{m.dose}</span></p>
                    <p className="text-[13px] text-[var(--muted)]"><span className="tnum sm:hidden">{m.time}, </span>{m.how}</p>
                  </div>
                  {m.state === 'taken' && <span className="tnum shrink-0 text-[13px] text-[var(--wasl)]">Taken {m.at}</span>}
                  {m.state === 'due' && <button className="h-9 shrink-0 rounded-full border border-[var(--hair)] px-4 text-[13px] font-medium hover:border-[var(--wasl)]">Mark taken</button>}
                  {m.state === 'rescue' && <span className="shrink-0 text-[13px] text-[var(--muted)]">Rescue</span>}
                </li>
              ))}
            </ol>
          </section>

          {/* Peak flow */}
          <section className="rounded-[20px] border border-[var(--hair)] bg-white p-5 sm:p-6" aria-labelledby="pf-title">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 id="pf-title" className="text-[17px] font-semibold tracking-[-0.01em]">Morning peak flow</h3>
                <p className="mt-1 max-w-[46ch] text-[14px] text-[var(--ink-2)]">Back in your green zone after the cold on 9 December. This week averages {avg} L/min, {pct}% of your best.</p>
              </div>
              <p className="tnum text-right"><span className="text-[32px] font-semibold leading-none tracking-[-0.03em]">{peakFlow[peakFlow.length - 1]}</span><span className="ml-1 text-[14px] text-[var(--muted)]">L/min today</span></p>
            </div>
            <div className="mt-4"><PeakFlowChart /></div>
          </section>
        </div>

        <div className="space-y-6">
          <HealthPass />

          <section className="rounded-[20px] border border-[var(--hair)] bg-white" aria-labelledby="access">
            <div className="px-5 pt-5">
              <h3 id="access" className="text-[17px] font-semibold tracking-[-0.01em]">Who can see your record</h3>
              <p className="mt-1 text-[13px] text-[var(--muted)]">Each scan asks you first. You can take access back at any time.</p>
            </div>
            <ul className="mt-3 pb-1">
              {access.map((a) => (
                <li key={a.who} className="border-t border-[var(--hair)] px-5 py-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="flex items-center gap-2 text-[14px] font-medium">
                        {a.who}
                        {a.live && <span className="h-1.5 w-1.5 rounded-full bg-[var(--mint)] ring-2 ring-[#D6F7E8]" aria-label="Viewing now" />}
                      </p>
                      <p className="text-[13px] text-[var(--muted)]">{a.scope}</p>
                      <p className="mt-1 text-[12px] text-[var(--muted)]">{a.last}. {a.until}.</p>
                    </div>
                    <button className="shrink-0 text-[13px] font-medium text-[var(--clay)] hover:underline">Remove</button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
