'use client';

import { useState, type ReactNode } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { FolderArt } from '@/components/app/Art';
import { PageHead, HeadButton, Card, CardTitle, Tag, Sheet, Field, tones, type Tone } from '@/components/app/Kit';
import { useRecord, fmtDate } from '@/lib/hooks/useRecord';
import { type Rec } from '@/lib/demo';
import { IcDrop, IcLung, IcCheck } from '@/components/fun/Icons';

type Allergy = Rec['allergies'][number];

function age(dob: string) {
  const d = new Date(dob), t = new Date('2026-12-18');
  let a = t.getFullYear() - d.getFullYear();
  if (t < new Date(t.getFullYear(), d.getMonth(), d.getDate())) a--;
  return a;
}

function Vital({ label, value, unit, tone, icon }: { label: string; value: string | number; unit?: string; tone: Tone; icon: ReactNode }) {
  const t = tones[tone];
  return (
    <div className="flex items-center gap-3 rounded-[20px] border-2 border-[var(--hair)] bg-white p-3.5" style={{ boxShadow: '0 4px 0 var(--hair)' }}>
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[16px]" style={{ background: t.soft, color: t.edge }}>{icon}</span>
      <div className="min-w-0">
        <p className="text-[13px] font-bold text-[var(--muted)]">{label}</p>
        <p className="tnum truncate text-[20px] font-black leading-tight">{value}{unit && <span className="ml-1 text-[13px] font-extrabold text-[var(--muted)]">{unit}</span>}</p>
      </div>
    </div>
  );
}

function Row({ title, sub, aside }: { title: string; sub?: string; aside?: ReactNode }) {
  return (
    <li className="flex items-center gap-3 py-3">
      <div className="min-w-0 flex-1">
        <p className="truncate text-[15.5px] font-black">{title}</p>
        {sub && <p className="text-[13.5px] font-bold text-[var(--muted)]">{sub}</p>}
      </div>
      {aside}
    </li>
  );
}

const Ruler = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><rect x="3" y="8" width="18" height="8" rx="2" /><path d="M7 8v3M11 8v4M15 8v3M19 8v4" /></svg>
);
const Scale = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><rect x="3" y="4" width="18" height="16" rx="4" /><path d="M8 10a4 4 0 0 1 8 0M12 10l1.5-2" /></svg>
);
const Cake = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 20h16v-7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2zM4 15c2.5 1.5 5.5 1.5 8 0s5.5-1.5 8 0M12 11V7M12 4.5v.5" /></svg>
);

export default function RecordPage() {
  const { record, save, demo } = useRecord();
  const p = record.personalInfo;
  const [add, setAdd] = useState<Allergy | null>(null);
  const severe = record.allergies.filter((a) => a.severity === 'Severe');

  const saveAllergy = async () => {
    if (!add?.allergen.trim()) return;
    await save({ allergies: [...record.allergies, add] });
    setAdd(null);
  };

  return (
    <DashboardLayout title="My record">
      <div className="mx-auto max-w-[1120px] space-y-6 px-4 py-6 sm:px-8 lg:py-8">
        <PageHead tone="sky" title="Your medical record" sub="Everything your doctors need, in one place. Allergies always show first when someone scans your pass." art={<FolderArt className="w-full" />}>
          <HeadButton onClick={() => setAdd({ allergen: '', severity: 'Mild', reaction: '', diagnosedDate: '' })} edge="var(--sky-dark)">Add an allergy</HeadButton>
          <HeadButton href="/dashboard/downloads" edge="var(--sky-dark)">Download as PDF</HeadButton>
        </PageHead>

        <section className="relative overflow-hidden rounded-[24px] bg-[var(--berry)] p-5 text-white sm:p-6" style={{ boxShadow: '0 6px 0 var(--berry-dark)' }}>
          <svg className="pointer-events-none absolute -right-10 -top-10 h-[220px] w-[220px] opacity-15" viewBox="0 0 100 100" aria-hidden><path d="M50 6 94 84H6z" fill="#fff" /></svg>
          <div className="relative flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-[14px] font-black text-white/85">Allergies</p>
              <h2 className="mt-0.5 text-[26px] font-black leading-tight tracking-[-0.02em]">{severe.length ? `Severe reaction to ${severe.map((a) => a.allergen.toLowerCase()).join(' and ')}` : 'No severe allergies'}</h2>
            </div>
            <span className="rounded-full bg-white px-3 py-1.5 text-[13px] font-black text-[var(--berry-dark)]">Always shown at a scan</span>
          </div>
          <ul className="relative mt-4 grid gap-2.5 sm:grid-cols-2">
            {record.allergies.map((a) => (
              <li key={a.allergen} className="rounded-[18px] bg-white/15 p-3.5 ring-2 ring-inset ring-white/25">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[17px] font-black">{a.allergen}</p>
                  <span className={`rounded-full px-2.5 py-1 text-[12px] font-black ${a.severity === 'Severe' ? 'bg-white text-[var(--berry-dark)]' : 'bg-white/25'}`}>{a.severity}</span>
                </div>
                <p className="mt-0.5 text-[14px] font-bold text-white/90">{a.reaction}{a.diagnosedDate ? `, since ${fmtDate(a.diagnosedDate, { month: 'long', year: 'numeric' })}` : ''}</p>
              </li>
            ))}
          </ul>
        </section>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Vital label="Blood type" value={p.bloodType} tone="berry" icon={<IcDrop className="h-6 w-6" />} />
          <Vital label="Age" value={age(p.dateOfBirth)} unit="years" tone="sun" icon={<Cake />} />
          <Vital label="Height" value={p.height} unit="cm" tone="sky" icon={<Ruler />} />
          <Vital label="Weight" value={p.weight} unit="kg" tone="leaf" icon={<Scale />} />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card>
            <CardTitle>Conditions</CardTitle>
            <ul className="divide-y-2 divide-[var(--hair)]">
              {record.conditions.map((c) => (
                <Row key={c.name} title={c.name} sub={`${c.notes} ${c.treatedBy ? `Followed by ${c.treatedBy}.` : ''}`} aside={<Tag tone={c.status === 'Resolved' ? 'gray' : 'sky'}>{c.status}</Tag>} />
              ))}
            </ul>
          </Card>

          <Card>
            <CardTitle aside={<Tag tone="leaf">Up to date</Tag>}>Vaccines</CardTitle>
            <ul className="divide-y-2 divide-[var(--hair)]">
              {record.immunizations.map((v) => (
                <Row key={v.vaccine} title={v.vaccine} sub={v.administeredBy} aside={<span className="tnum shrink-0 text-[13.5px] font-black text-[var(--muted)]">{fmtDate(v.date)}</span>} />
              ))}
            </ul>
          </Card>

          <Card>
            <CardTitle>Surgeries</CardTitle>
            <ul className="divide-y-2 divide-[var(--hair)]">
              {record.surgeries.map((s) => (
                <Row key={s.procedure} title={s.procedure} sub={`${s.hospital}, ${s.surgeon}. ${s.outcome}.`} aside={<span className="tnum shrink-0 text-[13.5px] font-black text-[var(--muted)]">{fmtDate(s.date, { year: 'numeric', month: 'short' })}</span>} />
              ))}
            </ul>
          </Card>

          <Card>
            <CardTitle>Family history</CardTitle>
            <div className="flex flex-wrap gap-2.5">
              {record.familyHistory.map((f) => (
                <span key={f.condition + f.relationship} className="rounded-[16px] border-2 border-[var(--hair)] px-3.5 py-2.5">
                  <span className="block text-[15px] font-black">{f.condition}</span>
                  <span className="block text-[13px] font-bold text-[var(--muted)]">{f.relationship}</span>
                </span>
              ))}
            </div>
          </Card>

          <Card>
            <CardTitle>Everyday habits</CardTitle>
            <dl className="grid grid-cols-2 gap-3">
              {[
                ['Smoking', record.lifestyle.smokingStatus],
                ['Alcohol', record.lifestyle.alcoholConsumption],
                ['Exercise', record.lifestyle.exerciseFrequency],
                ['Sleep', record.lifestyle.sleepPattern],
              ].map(([k, v]) => (
                <div key={k} className="rounded-[16px] bg-[var(--soft)] p-3">
                  <dt className="text-[13px] font-bold text-[var(--muted)]">{k}</dt>
                  <dd className="text-[15px] font-black">{v}</dd>
                </div>
              ))}
            </dl>
          </Card>

          <Card className="relative overflow-hidden">
            <CardTitle>In an emergency, call</CardTitle>
            <div className="flex items-center gap-4">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[var(--leaf)] text-white" style={{ boxShadow: '0 4px 0 var(--leaf-dark)' }}>
                <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>
              </span>
              <div className="min-w-0">
                <p className="text-[18px] font-black">{p.emergencyContact.name}</p>
                <p className="text-[14px] font-bold text-[var(--muted)]">{p.emergencyContact.relationship}</p>
                <p className="tnum text-[16px] font-black text-[var(--leaf-dark)]">{p.emergencyContact.phone}</p>
              </div>
            </div>
          </Card>
        </div>

        <Card>
          <CardTitle>Notes from recent visits</CardTitle>
          <ol className="relative space-y-4 pl-8">
            <span className="absolute bottom-2 left-[13px] top-2 w-[3px] rounded-full bg-[var(--hair)]" aria-hidden />
            {record.visits.map((v) => (
              <li key={v.date + v.reason} className="relative">
                <span className="absolute -left-8 top-0.5 grid h-7 w-7 place-items-center rounded-full bg-[var(--sky)] text-white ring-4 ring-white"><IcCheck className="h-4 w-4" /></span>
                <p className="text-[13px] font-black text-[var(--sky-dark)]">{fmtDate(v.date, { weekday: 'short', day: 'numeric', month: 'long' })}, {v.provider}</p>
                <p className="text-[16px] font-black">{v.reason}: {v.diagnosis}</p>
                <p className="text-[14px] font-bold text-[var(--muted)]">{v.treatment}. Next check: {v.followUp}.</p>
              </li>
            ))}
          </ol>
        </Card>
        {demo && <p className="px-1 text-[13px] font-bold text-[var(--muted)]">This is a sample record, so changes stay on this screen.</p>}
      </div>

      <Sheet open={!!add} onClose={() => setAdd(null)} title="Add an allergy">
        {add && (
          <div className="space-y-3.5">
            <Field label="What you're allergic to" value={add.allergen} onChange={(v) => setAdd({ ...add, allergen: v })} placeholder="For example, peanuts" />
            <div>
              <span className="mb-1.5 block text-[13.5px] font-extrabold text-[var(--ink-2)]">How bad is the reaction</span>
              <div className="grid grid-cols-3 gap-2">
                {['Mild', 'Moderate', 'Severe'].map((s) => (
                  <button key={s} onClick={() => setAdd({ ...add, severity: s })} aria-pressed={add.severity === s} className={`rounded-[14px] border-2 py-2.5 text-[14px] font-black ${add.severity === s ? (s === 'Severe' ? 'border-[var(--berry)] bg-[var(--berry)] text-white' : 'border-[var(--sky)] bg-[var(--sky-soft)] text-[var(--sky-dark)]') : 'border-[var(--hair)]'}`}>{s}</button>
                ))}
              </div>
            </div>
            <Field label="What happens" value={add.reaction} onChange={(v) => setAdd({ ...add, reaction: v })} placeholder="Rash, swelling" />
            <Field label="Since" value={add.diagnosedDate} onChange={(v) => setAdd({ ...add, diagnosedDate: v })} type="date" />
            <button className="btn3d btn-sky w-full py-3 text-[15px] disabled:opacity-50" disabled={!add.allergen.trim()} onClick={saveAllergy}>Add allergy</button>
          </div>
        )}
      </Sheet>
    </DashboardLayout>
  );
}
