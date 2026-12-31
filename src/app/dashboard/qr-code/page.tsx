'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import QRCode from 'react-qr-code';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import Pass from '@/components/fun/Pass';
import Buddy from '@/components/fun/Buddy';
import { PassArt } from '@/components/app/Art';
import { PageHead, HeadButton, Card, CardTitle, Tag, Avatar } from '@/components/app/Kit';
import { MarkTile } from '@/components/brand/Mark';
import { useRecord } from '@/lib/hooks/useRecord';
import { patient } from '@/lib/demo';
import { IcCheck, IcLock } from '@/components/fun/Icons';

const scans = [
  { who: 'Dr. Youssef Benali', where: 'Clinique Agdal', when: 'Today, 10:42', what: 'Full record', color: 'var(--leaf)' },
  { who: 'Dr. Nadia Tazi', where: 'CHU Ibn Sina', when: '2 Dec, 15:20', what: 'Asthma and medicines', color: 'var(--sky)' },
  { who: 'Pharmacie Al Amal', where: 'Agdal', when: '28 Nov, 17:05', what: 'Prescriptions only', color: 'var(--sun)' },
];

export default function HealthPassPage() {
  const { record } = useRecord();
  const [recordId, setRecordId] = useState('');
  const [big, setBig] = useState(false);
  const [copied, setCopied] = useState(false);
  const [seconds, setSeconds] = useState(60);

  useEffect(() => {
    fetch('/api/user').then((r) => (r.ok ? r.json() : null)).then((d) => d?.user?.medicalRecordId && setRecordId(d.user.medicalRecordId)).catch(() => {});
  }, []);
  useEffect(() => {
    const t = setInterval(() => setSeconds((s) => (s <= 1 ? 60 : s - 1)), 1000);
    return () => clearInterval(t);
  }, []);

  const value = recordId ? `waslmed://medical-record/${recordId}` : 'waslmed://medical-record/WSL01934471';
  const copy = () => { navigator.clipboard?.writeText(value); setCopied(true); setTimeout(() => setCopied(false), 1800); };
  const allergies = record.allergies || [];
  const shown = [
    { label: 'Allergies', note: allergies.map((a) => a.allergen).join(', ') || 'None recorded', always: true },
    { label: 'Medicines', note: `${(record.medications || []).filter((m) => m.status !== 'Stopped').length} you take now` },
    { label: 'Conditions', note: (record.conditions || []).filter((c) => c.status !== 'Resolved').map((c) => c.name).join(', ') },
    { label: 'Blood type', note: record.personalInfo?.bloodType || patient.blood },
  ];

  return (
    <DashboardLayout title="Health pass">
      <div className="mx-auto max-w-[1120px] space-y-6 px-4 py-6 sm:px-8 lg:py-8">
        <PageHead tone="sky" title="Your health pass" sub="Show it at the front desk. The code changes every minute, and every scan asks you first." art={<PassArt className="w-full" />}>
          <HeadButton onClick={() => setBig(true)} edge="var(--sky-dark)">Make the code bigger</HeadButton>
          <HeadButton onClick={copy} edge="var(--sky-dark)">{copied ? 'Link copied' : 'Copy link'}</HeadButton>
        </PageHead>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="space-y-6">
            <div className="relative rounded-[28px] bg-[var(--sky-soft)] p-5 sm:p-8">
              <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
                <circle cx="50%" cy="46%" r="200" fill="#fff" opacity=".5" />
                <circle cx="50%" cy="46%" r="140" fill="#fff" opacity=".6" />
              </svg>
              <div className="relative mx-auto max-w-[380px]">
                <Pass value={value} />
                <div className="mt-5 flex items-center justify-center gap-3 text-[14px] font-extrabold text-[var(--sky-dark)]">
                  <span className="relative grid h-9 w-9 place-items-center">
                    <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90"><circle cx="18" cy="18" r="15" fill="none" stroke="#fff" strokeWidth="4" /><circle cx="18" cy="18" r="15" fill="none" stroke="var(--sky)" strokeWidth="4" strokeLinecap="round" strokeDasharray={94.2} strokeDashoffset={94.2 * (1 - seconds / 60)} /></svg>
                    <span className="tnum text-[11px] font-black">{seconds}</span>
                  </span>
                  New code in {seconds} seconds
                </div>
              </div>
              <Buddy pose="hold" look={-1} className="absolute bottom-2 right-3 hidden w-[84px] sm:block" />
            </div>

            <Card>
              <CardTitle>How a scan works</CardTitle>
              <ol className="space-y-3.5">
                {[
                  ['Show the code', 'The front desk or your doctor scans it with the WaslMed app.'],
                  ['You get a request', 'Your phone shows who is asking and what they want to see.'],
                  ['You choose', 'Allow all of it, part of it, or nothing. Allergies are always shown.'],
                ].map(([t, d], i) => (
                  <li key={t} className="flex gap-3.5">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-[15px] font-black text-white" style={{ background: 'var(--sky)', boxShadow: '0 3px 0 var(--sky-dark)' }}>{i + 1}</span>
                    <div>
                      <p className="text-[15px] font-black">{t}</p>
                      <p className="text-[14px] font-bold text-[var(--muted)]">{d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardTitle aside={<Link href="/dashboard/doctors" className="text-[14px] font-black text-[var(--sky)]">Change</Link>}>What a scan shows first</CardTitle>
              <ul className="divide-y-2 divide-[var(--hair)]">
                {shown.map((s) => (
                  <li key={s.label} className="flex items-center gap-3 py-3">
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${s.always ? 'bg-[var(--berry)]' : 'bg-[var(--leaf)]'} text-white`}>
                      {s.always ? <IcLock className="h-5 w-5" /> : <IcCheck className="h-5 w-5" />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[15px] font-extrabold">{s.label}</p>
                      <p className="truncate text-[13.5px] font-bold text-[var(--muted)]">{s.note}</p>
                    </div>
                    {s.always && <Tag tone="berry">Always shown</Tag>}
                  </li>
                ))}
              </ul>
              <p className="mt-2 rounded-[14px] bg-[var(--soft)] px-3.5 py-3 text-[13.5px] font-bold text-[var(--ink-2)]">
                Lab results, mental health notes and documents stay hidden until you allow them for a visit.
              </p>
            </Card>

            <Card>
              <CardTitle aside={<Tag tone="gray">Last 30 days</Tag>}>Recent scans</CardTitle>
              <ul className="space-y-3">
                {scans.map((s) => (
                  <li key={s.who} className="flex items-center gap-3">
                    <Avatar name={s.who} color={s.color} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[15px] font-extrabold">{s.who}</p>
                      <p className="truncate text-[13px] font-bold text-[var(--muted)]">{s.where}, {s.what.toLowerCase()}</p>
                    </div>
                    <span className="shrink-0 text-right text-[12.5px] font-black text-[var(--muted)]">{s.when}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="relative overflow-hidden" pad="p-5">
              <div className="flex items-center gap-4">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-[18px] bg-[var(--berry)] text-[24px] font-black text-white" style={{ boxShadow: '0 4px 0 var(--berry-dark)' }}>!</span>
                <div>
                  <p className="text-[16px] font-black">If you can&apos;t show your phone</p>
                  <p className="text-[14px] font-bold text-[var(--muted)]">Your record number is <span className="tnum font-black text-[var(--ink)]">{patient.record}</span>. Staff can find you with it and your date of birth.</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {big && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-white p-6" onClick={() => setBig(false)}>
          <div className="text-center">
            <div className="relative mx-auto inline-block rounded-[28px] border-2 border-[var(--hair)] p-6" style={{ boxShadow: '0 6px 0 var(--hair)' }}>
              <QRCode value={value} size={300} fgColor="#1D2B36" level="H" />
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[14px] bg-white p-1.5"><MarkTile className="h-12 w-12" /></span>
            </div>
            <p className="mt-6 text-[22px] font-black">{patient.name}</p>
            <p className="tnum text-[16px] font-bold text-[var(--muted)]">{patient.record}</p>
            <button className="btn3d btn-white mt-6 px-6 py-3 text-[15px]" onClick={() => setBig(false)}>Done</button>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
