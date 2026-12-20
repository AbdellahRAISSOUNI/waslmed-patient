'use client';

import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { VisitArt } from '@/components/app/Art';
import { PageHead, HeadButton, Card, CardTitle, Tag, Tabs, Avatar, Empty } from '@/components/app/Kit';
import { ClinicBadge } from '@/components/fun/World';
import { demoVisits } from '@/lib/demo';
import { IcCheck } from '@/components/fun/Icons';

type Visit = (typeof demoVisits)[number];
const TODAY = '2026-12-18';
const colors: Record<string, string> = { 'Dr. Nadia Tazi': 'var(--sky)', 'Dr. Youssef Benali': 'var(--leaf)', 'Dr. Leila Amrani': 'var(--grape)' };

const day = (d: string) => new Date(`${d}T12:00:00`);
const fmt = (d: string, o: Intl.DateTimeFormatOptions) => day(d).toLocaleDateString('en-GB', o);

function DateTile({ d, tone = 'grape' }: { d: string; tone?: 'grape' | 'gray' }) {
  const g = tone === 'grape';
  return (
    <div className={`flex w-[68px] shrink-0 flex-col overflow-hidden rounded-[18px] border-2 text-center ${g ? 'border-[var(--grape-dark)]' : 'border-[var(--hair)]'}`} style={{ boxShadow: `0 4px 0 ${g ? 'var(--grape-dark)' : 'var(--hair)'}` }}>
      <span className={`py-1 text-[12px] font-black ${g ? 'bg-[var(--grape)] text-white' : 'bg-[var(--soft)] text-[var(--muted)]'}`}>{fmt(d, { month: 'short' })}</span>
      <span className="tnum bg-white pt-1 text-[26px] font-black leading-none">{fmt(d, { day: 'numeric' })}</span>
      <span className="bg-white pb-1.5 pt-0.5 text-[12px] font-extrabold text-[var(--muted)]">{fmt(d, { weekday: 'short' })}</span>
    </div>
  );
}

const prep = [
  { t: 'Bring your inhaler', d: 'Dr. Tazi asked to check how you use it.' },
  { t: 'Share your peak flow log', d: 'The last 14 mornings, from your Today page.' },
  { t: 'Note any night coughing', d: 'None so far this month.' },
];

export default function VisitsPage() {
  const [visits, setVisits] = useState<Visit[]>(demoVisits);
  const [tab, setTab] = useState<'up' | 'past'>('up');
  const [done, setDone] = useState<Record<number, boolean>>({ 1: true });

  useEffect(() => {
    fetch('/api/appointments').then((r) => (r.ok ? r.json() : null)).then((d) => {
      const list = Array.isArray(d) ? d : d?.appointments;
      if (!Array.isArray(list) || list.length === 0) return;
      setVisits(list.map((a: Record<string, string>, i: number) => ({
        id: a._id || `a${i}`, date: String(a.date).slice(0, 10), time: a.time || '', doctor: a.doctorName || 'Your doctor', role: a.specialization || '', place: a.location || '', type: a.type || 'Visit', reason: a.reason || a.type || 'Visit', status: a.status || 'scheduled',
      })));
    }).catch(() => {});
  }, []);

  const upcoming = visits.filter((v) => v.status === 'scheduled' && v.date >= TODAY).sort((a, b) => a.date.localeCompare(b.date));
  const past = visits.filter((v) => !(v.status === 'scheduled' && v.date >= TODAY)).sort((a, b) => b.date.localeCompare(a.date));
  const next = upcoming[0];
  const rest = tab === 'up' ? upcoming.slice(1) : past;
  const daysTo = next ? Math.round((day(next.date).getTime() - day(TODAY).getTime()) / 86400000) : 0;

  return (
    <DashboardLayout title="Visits">
      <div className="mx-auto max-w-[1120px] space-y-6 px-4 py-6 sm:px-8 lg:py-8">
        <PageHead
          tone="grape"
          title="Your visits"
          sub={next ? `Next: ${fmt(next.date, { weekday: 'long', day: 'numeric', month: 'long' })} at ${next.time} with ${next.doctor}.` : 'No visits booked. Your doctor can book one from their side.'}
          art={<VisitArt className="w-full" />}
        >
          <HeadButton href="/dashboard/messaging" edge="var(--grape-dark)">Message a doctor</HeadButton>
        </PageHead>

        {next && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
            <Card className="relative overflow-hidden">
              <ClinicBadge className="pointer-events-none absolute -right-6 -top-4 hidden w-[200px] opacity-90 sm:block" />
              <p className="text-[14px] font-black text-[var(--grape-dark)]">{daysTo === 0 ? 'Today' : daysTo === 1 ? 'Tomorrow' : `In ${daysTo} days`}</p>
              <div className="relative mt-3 flex items-start gap-4">
                <DateTile d={next.date} />
                <div className="min-w-0">
                  <h2 className="text-[24px] font-black leading-tight tracking-[-0.02em] text-balance">{next.reason}</h2>
                  <p className="mt-1 text-[15px] font-bold text-[var(--ink-2)]">{next.time}, {next.place}</p>
                </div>
              </div>
              <div className="relative mt-5 flex items-center gap-3 rounded-[18px] bg-[var(--grape-soft)] p-3.5">
                <Avatar name={next.doctor} color={colors[next.doctor] || 'var(--grape)'} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[16px] font-black">{next.doctor}</p>
                  <p className="truncate text-[13.5px] font-bold text-[var(--muted)]">{next.role}</p>
                </div>
                <span className="hidden sm:block"><Tag tone="grape">Can see asthma and medicines</Tag></span>
              </div>
              <p className="relative mt-4 text-[13.5px] font-bold text-[var(--muted)]">Show your health pass at the front desk when you arrive.</p>
            </Card>

            <Card>
              <CardTitle aside={<span className="tnum text-[14px] font-black text-[var(--grape-dark)]">{Object.values(done).filter(Boolean).length} of {prep.length}</span>}>Before you go</CardTitle>
              <ul className="space-y-2.5">
                {prep.map((p, i) => {
                  const on = !!done[i];
                  return (
                    <li key={p.t}>
                      <button onClick={() => setDone((d) => ({ ...d, [i]: !on }))} aria-pressed={on} className="flex w-full items-center gap-3.5 rounded-[18px] border-2 border-[var(--hair)] p-3 text-left">
                        <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 ${on ? 'border-[var(--grape)] bg-[var(--grape)] text-white shadow-[0_3px_0_var(--grape-dark)]' : 'border-[var(--hair)] text-transparent'}`}><IcCheck className="h-5 w-5" /></span>
                        <span className="min-w-0">
                          <span className={`block text-[15.5px] font-black ${on ? 'text-[var(--muted)] line-through decoration-2' : ''}`}>{p.t}</span>
                          <span className="block text-[13.5px] font-bold text-[var(--muted)]">{p.d}</span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </Card>
          </div>
        )}

        <Card>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-[20px] font-black tracking-[-0.02em]">{tab === 'up' ? 'Later visits' : 'Past visits'}</h2>
            <Tabs value={tab} onChange={setTab} items={[{ v: 'up', label: 'Coming up', count: Math.max(upcoming.length - 1, 0) }, { v: 'past', label: 'Past', count: past.length }]} />
          </div>
          {rest.length === 0 ? (
            <Empty title={tab === 'up' ? 'Nothing else booked' : 'No past visits yet'} sub={tab === 'up' ? 'When a doctor books a visit, it shows up here and on your Today page.' : 'Visits move here once they have happened, with the doctor’s notes.'} />
          ) : (
            <ul className="divide-y-2 divide-[var(--hair)]">
              {rest.map((v) => (
                <li key={v.id} className="flex items-center gap-4 py-3.5">
                  <DateTile d={v.date} tone={v.status === 'scheduled' ? 'grape' : 'gray'} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[16px] font-black">{v.reason}</p>
                    <p className="truncate text-[14px] font-bold text-[var(--ink-2)]">{v.doctor}{v.role ? `, ${v.role.toLowerCase()}` : ''}</p>
                    <p className="truncate text-[13px] font-bold text-[var(--muted)]">{v.time}{v.place ? `, ${v.place}` : ''}</p>
                  </div>
                  {v.status === 'completed' && <Tag tone="leaf">Done</Tag>}
                  {v.status === 'cancelled' && <Tag tone="gray">Cancelled</Tag>}
                  {v.status === 'no-show' && <Tag tone="berry">Missed</Tag>}
                  {v.status === 'scheduled' && <Tag tone="grape">Booked</Tag>}
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </DashboardLayout>
  );
}
