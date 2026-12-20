'use client';

import { useMemo, useState } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { PillsArt } from '@/components/app/Art';
import { PageHead, HeadButton, Card, CardTitle, Tag, Tabs, Sheet, Field, Empty, tones, type Tone } from '@/components/app/Kit';
import { useRecord, fmtDate } from '@/lib/hooks/useRecord';
import { type Rec } from '@/lib/demo';
import { IcCheck } from '@/components/fun/Icons';

type Med = Rec['medications'][number];
const blank: Med = { name: '', dosage: '', frequency: '', startDate: '', endDate: '', prescribedBy: '', purpose: '', instructions: '', refillsRemaining: '', status: 'Active' };

function slotOf(m: Med): 'Morning' | 'Evening' | 'When needed' {
  const f = m.frequency.toLowerCase();
  if (f.includes('when needed') || f.includes('as needed')) return 'When needed';
  if (f.includes('evening') || f.includes('night') || /\b(1[7-9]|2\d):/.test(f)) return 'Evening';
  return 'Morning';
}
const slotTone: Record<string, Tone> = { Morning: 'sun', Evening: 'grape', 'When needed': 'sky' };

// A drawn pill or inhaler, coloured by when it is taken.
function MedIcon({ m, tone }: { m: Med; tone: Tone }) {
  const t = tones[tone];
  const inhaler = /inhaler|puff/i.test(m.name + m.dosage);
  return (
    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-[18px]" style={{ background: t.soft }}>
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden>
        {inhaler ? (
          <g>
            <rect x="12" y="5" width="14" height="22" rx="5" fill={t.bg} />
            <rect x="12" y="5" width="14" height="6" rx="3" fill="#fff" opacity=".35" />
            <path d="M14 25h16a4 4 0 0 1 4 4v3a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3z" fill={t.edge} />
            <rect x="27" y="28" width="5" height="4" rx="1.5" fill="#fff" opacity=".6" />
          </g>
        ) : (
          <g transform="rotate(-35 20 20)">
            <rect x="6" y="13" width="28" height="14" rx="7" fill="#fff" stroke={t.edge} strokeWidth="2.5" />
            <path d="M20 13h7a7 7 0 0 1 0 14h-7z" fill={t.bg} />
            <rect x="9" y="16" width="7" height="3" rx="1.5" fill={t.soft} />
          </g>
        )}
      </svg>
    </span>
  );
}

export default function MedicinesPage() {
  const { record, save, demo } = useRecord();
  const meds = record.medications || [];
  const [tab, setTab] = useState<'Active' | 'Stopped'>('Active');
  const [taken, setTaken] = useState<Record<string, boolean>>({ Levothyroxine: true, 'Vitamin D3': true });
  const [edit, setEdit] = useState<{ i: number; m: Med } | null>(null);

  const active = meds.filter((m) => m.status !== 'Stopped');
  const stopped = meds.filter((m) => m.status === 'Stopped');
  const groups = useMemo(() => {
    const g: Record<string, Med[]> = { Morning: [], Evening: [], 'When needed': [] };
    active.forEach((m) => g[slotOf(m)].push(m));
    return g;
  }, [active]);
  const scheduled = active.filter((m) => slotOf(m) !== 'When needed');
  const done = scheduled.filter((m) => taken[m.name]).length;
  const lowRefills = active.filter((m) => m.refillsRemaining !== '' && Number(m.refillsRemaining) === 0);

  const open = (m?: Med) => setEdit(m ? { i: meds.indexOf(m), m: { ...m } } : { i: -1, m: { ...blank } });
  const commit = async () => {
    if (!edit || !edit.m.name.trim()) return;
    const next = [...meds];
    if (edit.i >= 0) next[edit.i] = edit.m; else next.unshift(edit.m);
    await save({ medications: next });
    setEdit(null);
  };
  const setStatus = async (m: Med, status: string) => {
    const next = meds.map((x) => (x === m ? { ...x, status, endDate: status === 'Stopped' ? new Date().toISOString().slice(0, 10) : x.endDate } : x));
    await save({ medications: next });
  };
  const remove = async () => {
    if (!edit || edit.i < 0) return;
    await save({ medications: meds.filter((_, i) => i !== edit.i) });
    setEdit(null);
  };

  const list = tab === 'Active' ? active : stopped;

  return (
    <DashboardLayout title="Medicines">
      <div className="mx-auto max-w-[1120px] space-y-6 px-4 py-6 sm:px-8 lg:py-8">
        <PageHead tone="leaf" title="Your medicines" sub={`${active.length} medicines you take now. Tick them off as you go, and your doctors see the same list.`} art={<PillsArt className="w-full" />}>
          <HeadButton onClick={() => open()} edge="var(--leaf-dark)">Add a medicine</HeadButton>
        </PageHead>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <Card>
            <CardTitle aside={<span className="tnum text-[14px] font-black text-[var(--leaf-dark)]">{done} of {scheduled.length} taken</span>}>Today, Friday 18 December</CardTitle>
            <div className="mb-5 h-3 overflow-hidden rounded-full bg-[var(--soft)]">
              <div className="h-full rounded-full bg-[var(--leaf)] transition-[width] duration-500" style={{ width: `${scheduled.length ? (done / scheduled.length) * 100 : 0}%` }} />
            </div>
            <div className="space-y-5">
              {(['Morning', 'Evening', 'When needed'] as const).map((slot) => groups[slot].length > 0 && (
                <div key={slot}>
                  <p className="mb-2.5 text-[14px] font-black" style={{ color: tones[slotTone[slot]].ink }}>{slot}</p>
                  <ul className="space-y-2.5">
                    {groups[slot].map((m) => {
                      const on = !!taken[m.name];
                      const needed = slot === 'When needed';
                      return (
                        <li key={m.name} className="flex items-center gap-3.5 rounded-[18px] border-2 border-[var(--hair)] p-3">
                          <MedIcon m={m} tone={slotTone[slot]} />
                          <div className="min-w-0 flex-1">
                            <p className="text-[16px] font-black leading-tight">{m.name}</p>
                            <p className="truncate text-[13.5px] font-bold text-[var(--muted)]">{m.dosage}, {m.frequency.toLowerCase()}</p>
                          </div>
                          {needed ? (
                            <span className="shrink-0"><span className="hidden sm:inline"><Tag tone="sky">Only if you need it</Tag></span><span className="sm:hidden"><Tag tone="sky">As needed</Tag></span></span>
                          ) : (
                            <button
                              onClick={() => setTaken((t) => ({ ...t, [m.name]: !on }))}
                              aria-pressed={on}
                              aria-label={on ? `Mark ${m.name} as not taken` : `Mark ${m.name} as taken`}
                              className={`grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 transition-colors ${on ? 'border-[var(--leaf)] bg-[var(--leaf)] text-white shadow-[0_4px_0_var(--leaf-dark)]' : 'border-[var(--hair)] bg-white text-transparent shadow-[0_4px_0_var(--hair)] hover:text-[var(--hair)]'}`}
                            >
                              <IcCheck className="h-6 w-6" />
                            </button>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </Card>

          <div className="space-y-6">
            {lowRefills.length > 0 && (
              <Card className="border-[var(--sun)] bg-[#FFF8E1]" >
                <div className="flex items-start gap-3.5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[16px] bg-[var(--sun)] text-[22px] font-black text-[var(--ink)]" style={{ boxShadow: '0 4px 0 var(--sun-dark)' }}>!</span>
                  <div>
                    <p className="text-[16px] font-black">Refill needed soon</p>
                    <p className="text-[14px] font-bold text-[var(--ink-2)]">{lowRefills.map((m) => m.name).join(' and ')} {lowRefills.length > 1 ? 'have' : 'has'} no refills left. Ask {lowRefills[0].prescribedBy} for a new prescription.</p>
                  </div>
                </div>
              </Card>
            )}
            <Card>
              <CardTitle>This week</CardTitle>
              <div className="flex justify-between gap-1.5">
                {['Sa', 'Su', 'Mo', 'Tu', 'We', 'Th', 'Fr'].map((d, i) => {
                  const full = i < 6;
                  const today = i === 6;
                  return (
                    <div key={d} className="flex flex-col items-center gap-1.5">
                      <span className={`grid h-9 w-9 place-items-center rounded-full sm:h-11 sm:w-11 ${full ? 'bg-[var(--leaf)] text-white shadow-[0_3px_0_var(--leaf-dark)]' : today ? 'border-[3px] border-dashed border-[var(--leaf)] text-[var(--leaf-dark)]' : 'bg-[var(--soft)]'}`}>
                        {full ? <IcCheck className="h-5 w-5" /> : <span className="tnum text-[12px] font-black">{done}/{scheduled.length}</span>}
                      </span>
                      <span className={`text-[12.5px] font-black ${today ? 'text-[var(--ink)]' : 'text-[var(--muted)]'}`}>{d}</span>
                    </div>
                  );
                })}
              </div>
              <p className="mt-4 text-[14px] font-bold text-[var(--muted)]">Every scheduled dose taken for six days in a row.</p>
            </Card>
            {demo && (
              <p className="px-1 text-[13px] font-bold text-[var(--muted)]">This is a sample record, so changes stay on this screen.</p>
            )}
          </div>
        </div>

        <Card>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-[20px] font-black tracking-[-0.02em]">All medicines</h2>
            <Tabs value={tab} onChange={setTab} items={[{ v: 'Active', label: 'Taking now', count: active.length }, { v: 'Stopped', label: 'Stopped', count: stopped.length }]} />
          </div>
          {list.length === 0 ? (
            <Empty title={tab === 'Active' ? 'No medicines yet' : 'Nothing stopped'} sub={tab === 'Active' ? 'Add what you take, so a doctor sees it at your next scan.' : 'Medicines you stop will move here, with the date you stopped.'} action={tab === 'Active' ? <button className="btn3d btn-leaf px-5 py-3 text-[15px]" onClick={() => open()}>Add a medicine</button> : undefined} />
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {list.map((m) => {
                const tone = m.status === 'Stopped' ? 'berry' : slotTone[slotOf(m)];
                const refills = m.refillsRemaining === '' ? null : Number(m.refillsRemaining);
                return (
                  <article key={m.name} className="rounded-[20px] border-2 border-[var(--hair)] p-4">
                    <div className="flex items-start gap-3.5">
                      <MedIcon m={m} tone={tone} />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <p className="truncate text-[17px] font-black">{m.name}</p>
                          {m.status === 'Stopped' && <Tag tone="berry">Stopped</Tag>}
                        </div>
                        <p className="text-[14px] font-bold text-[var(--ink-2)]">{m.dosage}, {m.frequency.toLowerCase()}</p>
                        {m.purpose && <p className="text-[13.5px] font-bold text-[var(--muted)]">Used for: {m.purpose}</p>}
                      </div>
                    </div>
                    <dl className="mt-3.5 grid grid-cols-2 gap-2.5 rounded-[14px] bg-[var(--soft)] p-3 text-[13px]">
                      <div><dt className="font-bold text-[var(--muted)]">Prescribed by</dt><dd className="truncate font-extrabold">{m.prescribedBy || 'Not set'}</dd></div>
                      <div><dt className="font-bold text-[var(--muted)]">{m.status === 'Stopped' ? 'Stopped on' : 'Since'}</dt><dd className="font-extrabold">{fmtDate(m.status === 'Stopped' ? m.endDate : m.startDate)}</dd></div>
                      {m.instructions && <div className="col-span-2"><dt className="font-bold text-[var(--muted)]">How to take it</dt><dd className="font-extrabold">{m.instructions}</dd></div>}
                      {refills !== null && m.status !== 'Stopped' && (
                        <div className="col-span-2"><dt className="font-bold text-[var(--muted)]">Refills left</dt><dd className={`tnum font-extrabold ${refills === 0 ? 'text-[var(--sun-dark)]' : ''}`}>{refills === 0 ? 'None, ask for a new prescription' : refills}</dd></div>
                      )}
                    </dl>
                    <div className="mt-3.5 flex gap-2">
                      <button className="btn3d btn-white flex-1 py-2.5 text-[14px]" onClick={() => open(m)}>Edit</button>
                      {m.status === 'Stopped'
                        ? <button className="btn3d btn-white flex-1 py-2.5 text-[14px]" onClick={() => setStatus(m, 'Active')}>Take again</button>
                        : <button className="btn3d btn-white flex-1 py-2.5 text-[14px]" onClick={() => setStatus(m, 'Stopped')}>Mark as stopped</button>}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </Card>
      </div>

      <Sheet open={!!edit} onClose={() => setEdit(null)} title={edit?.i === -1 ? 'Add a medicine' : 'Edit medicine'}>
        {edit && (
          <div className="space-y-3.5">
            <Field label="Name" value={edit.m.name} onChange={(v) => setEdit({ ...edit, m: { ...edit.m, name: v } })} placeholder="For example, Ventolin" />
            <div className="grid grid-cols-2 gap-3">
              <Field label="Dose" value={edit.m.dosage} onChange={(v) => setEdit({ ...edit, m: { ...edit.m, dosage: v } })} placeholder="500 mg" />
              <Field label="Refills left" value={edit.m.refillsRemaining} onChange={(v) => setEdit({ ...edit, m: { ...edit.m, refillsRemaining: v } })} placeholder="2" type="number" />
            </div>
            <Field label="When you take it" value={edit.m.frequency} onChange={(v) => setEdit({ ...edit, m: { ...edit.m, frequency: v } })} placeholder="Every morning, 08:00" />
            <Field label="What it's for" value={edit.m.purpose} onChange={(v) => setEdit({ ...edit, m: { ...edit.m, purpose: v } })} placeholder="Blood pressure" />
            <Field label="Prescribed by" value={edit.m.prescribedBy} onChange={(v) => setEdit({ ...edit, m: { ...edit.m, prescribedBy: v } })} placeholder="Dr. Benali" />
            <Field label="How to take it" value={edit.m.instructions} onChange={(v) => setEdit({ ...edit, m: { ...edit.m, instructions: v } })} placeholder="With food" />
            <Field label="Started on" value={edit.m.startDate} onChange={(v) => setEdit({ ...edit, m: { ...edit.m, startDate: v } })} type="date" />
            <div className="flex gap-2.5 pt-2">
              {edit.i >= 0 && <button className="btn3d btn-white px-4 py-3 text-[15px] text-[var(--berry-dark)]" onClick={remove}>Remove</button>}
              <button className="btn3d btn-leaf flex-1 py-3 text-[15px] disabled:opacity-50" disabled={!edit.m.name.trim()} onClick={commit}>{edit.i === -1 ? 'Add medicine' : 'Save changes'}</button>
            </div>
          </div>
        )}
      </Sheet>
    </DashboardLayout>
  );
}
