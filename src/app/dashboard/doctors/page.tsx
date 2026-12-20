'use client';

import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { DoctorsArt } from '@/components/app/Art';
import { PageHead, HeadButton, Card, CardTitle, Tag, Avatar, Empty } from '@/components/app/Kit';
import { ShieldArt } from '@/components/fun/World';
import Buddy from '@/components/fun/Buddy';
import { demoDoctors } from '@/lib/demo';
import { IcLock } from '@/components/fun/Icons';

type Doc = (typeof demoDoctors)[number] & { reason?: string };
const palette = ['var(--leaf)', 'var(--sky)', 'var(--sun)', 'var(--grape)'];
const parts = ['Allergies', 'Medicines', 'Conditions', 'Lab results', 'Visit notes', 'Documents'];
const scopeParts: Record<string, string[]> = {
  'Full record': parts,
  'Asthma and medicines': ['Allergies', 'Medicines', 'Conditions', 'Lab results'],
  'Prescriptions only': ['Allergies', 'Medicines'],
  'Allergies and skin notes': ['Allergies', 'Conditions', 'Visit notes'],
};

export default function DoctorsPage() {
  const [docs, setDocs] = useState<Doc[]>(demoDoctors);
  const [open, setOpen] = useState<string | null>('d2');

  useEffect(() => {
    fetch('/api/patient/doctors').then((r) => (r.ok ? r.json() : null)).then((d) => {
      const list = d?.doctors;
      if (!Array.isArray(list) || list.length === 0) return;
      setDocs(list.map((x: Record<string, string>, i: number) => ({
        id: x.doctorId || `r${i}`, name: x.doctorName || 'Doctor', role: x.specialization || '', place: x.hospital || '', since: '', scope: 'Full record', until: 'Ongoing', last: '', status: x.status || 'approved', color: palette[i % palette.length], reason: x.reason,
      })));
    }).catch(() => {});
  }, []);

  const pending = docs.filter((d) => d.status === 'pending');
  const approved = docs.filter((d) => d.status === 'approved');
  const setStatus = (id: string, status: string) => setDocs((all) => all.map((d) => (d.id === id ? { ...d, status, since: status === 'approved' && !d.since ? 'December 2026' : d.since, until: status === 'approved' && !d.until ? 'Until 18 Jan' : d.until, last: status === 'approved' && !d.last ? 'Not opened yet' : d.last } : d)));

  return (
    <DashboardLayout title="Doctors">
      <div className="mx-auto max-w-[1120px] space-y-6 px-4 py-6 sm:px-8 lg:py-8">
        <PageHead tone="leaf" title="Who can see your record" sub={`${approved.length} doctors and places have access right now. You choose what each one sees, and you can stop it any time.`} art={<DoctorsArt className="w-full" />}>
          <HeadButton href="/dashboard/qr-code" edge="var(--leaf-dark)">Share with a new doctor</HeadButton>
        </PageHead>

        {pending.map((d) => (
          <section key={d.id} className="relative overflow-hidden rounded-[24px] border-2 border-[var(--grape)] bg-[var(--grape-soft)] p-5 sm:p-6" style={{ boxShadow: '0 6px 0 var(--grape)' }}>
            <Buddy pose="wave" look={-1} className="pointer-events-none absolute -bottom-5 right-3 hidden w-[120px] md:block" />
            <p className="text-[14px] font-black text-[var(--grape-dark)]">New request</p>
            <div className="mt-2 flex items-start gap-4 md:pr-[130px]">
              <Avatar name={d.name} color={d.color} size={56} />
              <div className="min-w-0">
                <h2 className="text-[22px] font-black leading-tight tracking-[-0.02em]">{d.name} wants to see your {d.scope.toLowerCase()}</h2>
                <p className="mt-1 text-[14.5px] font-bold text-[var(--ink-2)]">{d.role}, {d.place}.{d.reason ? ` Reason given: “${d.reason}”.` : ''}</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 md:pr-[130px]">
              {(scopeParts[d.scope] || parts).map((p) => <span key={p} className="rounded-full bg-white px-3 py-1.5 text-[13px] font-black text-[var(--grape-dark)] ring-2 ring-inset ring-[#D9CCFF]">{p}</span>)}
            </div>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <button className="btn3d px-5 py-3 text-[15px] text-white" style={{ background: 'var(--grape)', ['--edge' as string]: 'var(--grape-dark)' }} onClick={() => setStatus(d.id, 'approved')}>Allow for 30 days</button>
              <button className="btn3d btn-white px-5 py-3 text-[15px]" onClick={() => setStatus(d.id, 'rejected')}>Decline</button>
            </div>
          </section>
        ))}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <Card>
            <CardTitle aside={<Tag tone="leaf">{approved.length} with access</Tag>}>Sharing now</CardTitle>
            {approved.length === 0 ? (
              <Empty title="Nobody can see your record" sub="Show your health pass at a visit, and you'll be asked before anyone gets access." />
            ) : (
              <ul className="space-y-3">
                {approved.map((d) => {
                  const isOpen = open === d.id;
                  const sees = scopeParts[d.scope] || parts;
                  return (
                    <li key={d.id} className="rounded-[20px] border-2 border-[var(--hair)]">
                      <button className="flex w-full items-center gap-3.5 p-3.5 text-left" onClick={() => setOpen(isOpen ? null : d.id)} aria-expanded={isOpen}>
                        <Avatar name={d.name} color={d.color} />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[16px] font-black">{d.name}</p>
                          <p className="truncate text-[13.5px] font-bold text-[var(--muted)]">{d.scope}, {d.until.charAt(0).toLowerCase() + d.until.slice(1)}</p>
                        </div>
                        <svg viewBox="0 0 24 24" className={`h-6 w-6 shrink-0 text-[var(--muted)] transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="m6 9 6 6 6-6" /></svg>
                      </button>
                      {isOpen && (
                        <div className="border-t-2 border-[var(--hair)] p-4">
                          <dl className="grid grid-cols-2 gap-3 text-[13.5px] sm:grid-cols-3">
                            <div><dt className="font-bold text-[var(--muted)]">Role</dt><dd className="font-extrabold">{d.role}</dd></div>
                            <div><dt className="font-bold text-[var(--muted)]">Sharing since</dt><dd className="font-extrabold">{d.since || 'Today'}</dd></div>
                            <div><dt className="font-bold text-[var(--muted)]">Last opened</dt><dd className="font-extrabold">{d.last || 'Not yet'}</dd></div>
                          </dl>
                          <p className="mb-2 mt-4 text-[13.5px] font-extrabold text-[var(--ink-2)]">Can see</p>
                          <div className="flex flex-wrap gap-2">
                            {parts.map((p) => (
                              <span key={p} className={`rounded-full px-3 py-1.5 text-[13px] font-black ${sees.includes(p) ? 'bg-[var(--leaf-soft)] text-[var(--leaf-dark)]' : 'bg-[var(--soft)] text-[#9AA6B0] line-through'}`}>{p}</span>
                            ))}
                          </div>
                          <button className="btn3d btn-white mt-4 px-4 py-2.5 text-[14px] text-[var(--berry-dark)]" onClick={() => setStatus(d.id, 'revoked')}>Stop sharing</button>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </Card>

          <div className="space-y-6">
            <Card className="relative overflow-hidden">
              <ShieldArt className="float-right -mr-1 -mt-1 ml-3 w-[92px]" />
              <h2 className="text-[20px] font-black leading-tight tracking-[-0.02em]">You decide, every time</h2>
              <ul className="clear-right mt-4 space-y-3 text-[14.5px] font-bold text-[var(--ink-2)]">
                <li className="flex gap-2.5"><span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--leaf)]" />Nobody sees anything until you allow it on your phone.</li>
                <li className="flex gap-2.5"><span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--sky)]" />Access ends on the date you pick, or when you stop it.</li>
                <li className="flex gap-2.5"><span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--sun)]" />Every time someone opens your record, it shows up here.</li>
              </ul>
            </Card>
            <Card>
              <div className="flex items-center gap-3.5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[16px] bg-[var(--berry)] text-white" style={{ boxShadow: '0 4px 0 var(--berry-dark)' }}><IcLock className="h-6 w-6" /></span>
                <p className="text-[14.5px] font-bold text-[var(--ink-2)]"><span className="font-black text-[var(--ink)]">Allergies are always visible</span> to anyone who scans your pass, so an emergency team never misses them.</p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
