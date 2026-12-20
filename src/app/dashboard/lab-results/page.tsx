'use client';

import { useMemo, useState } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { LabArt } from '@/components/app/Art';
import { PageHead, HeadButton, Card, CardTitle, Tag, Tabs, tones } from '@/components/app/Kit';
import { useRecord, fmtDate } from '@/lib/hooks/useRecord';
import { type Rec } from '@/lib/demo';

type Lab = Rec['labTests'][number];
type Verdict = 'low' | 'high' | 'ok' | 'unknown';

const num = (s: string) => { const m = s.replace(',', '.').match(/-?\d+(\.\d+)?/); return m ? Number(m[0]) : NaN; };
function range(r: string): [number, number] | null {
  const n = r.replace(/,/g, '.').match(/\d+(\.\d+)?/g)?.map(Number) || [];
  if (/above/i.test(r) && n.length) return [n[0], NaN];
  if (/below/i.test(r) && n.length) return [NaN, n[0]];
  return n.length >= 2 ? [n[0], n[1]] : null;
}
function verdict(l: Lab): Verdict {
  const v = num(l.result), r = range(l.normalRange);
  if (!r || Number.isNaN(v)) return 'unknown';
  if (!Number.isNaN(r[0]) && v < r[0]) return 'low';
  if (!Number.isNaN(r[1]) && v > r[1]) return 'high';
  return 'ok';
}
const unit = (s: string) => s.replace(/^[^a-zA-Z%µ]*/, '').trim();
const words: Record<Verdict, string> = { low: 'Below the usual range', high: 'Above the usual range', ok: 'In the usual range', unknown: 'No range given' };

// A bar showing where a result falls against its usual range.
function RangeBar({ l }: { l: Lab }) {
  const v = num(l.result), r = range(l.normalRange), vd = verdict(l);
  if (!r || Number.isNaN(v)) return null;
  const lo = Number.isNaN(r[0]) ? 0 : r[0];
  const hi = Number.isNaN(r[1]) ? lo * 1.6 || 1 : r[1];
  const span = hi - lo || 1;
  const min = lo - span * 0.6, max = hi + span * 0.6;
  const pos = (x: number) => Math.min(100, Math.max(0, ((x - min) / (max - min)) * 100));
  const c = vd === 'ok' ? tones.leaf : tones.sun;
  return (
    <div className="relative mt-3 h-7">
      <div className="absolute inset-x-0 top-1/2 h-3 -translate-y-1/2 rounded-full bg-[var(--soft)]" />
      <div className="absolute top-1/2 h-3 -translate-y-1/2 rounded-full bg-[var(--leaf-soft)] ring-2 ring-inset ring-[#BFE6C4]" style={{ left: `${pos(lo)}%`, right: `${100 - pos(Number.isNaN(r[1]) ? max : hi)}%` }} />
      <span className="absolute top-1/2 grid h-7 w-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[3px] border-white" style={{ left: `${pos(v)}%`, background: c.bg, boxShadow: `0 3px 0 ${c.edge}` }} />
    </div>
  );
}

export default function LabsPage() {
  const { record } = useRecord();
  const labs = record.labTests || [];
  const [tab, setTab] = useState<'latest' | 'all'>('latest');

  const latest = useMemo(() => {
    const m = new Map<string, Lab>();
    [...labs].sort((a, b) => b.date.localeCompare(a.date)).forEach((l) => { if (!m.has(l.testName)) m.set(l.testName, l); });
    return [...m.values()];
  }, [labs]);
  const flagged = latest.filter((l) => verdict(l) === 'low' || verdict(l) === 'high');
  const history = (name: string) => labs.filter((l) => l.testName === name).sort((a, b) => a.date.localeCompare(b.date));
  const list = tab === 'latest' ? latest : [...labs].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <DashboardLayout title="Lab results">
      <div className="mx-auto max-w-[1120px] space-y-6 px-4 py-6 sm:px-8 lg:py-8">
        <PageHead tone="sky" title="Your lab results" sub={`${latest.length} tests from your last visits. ${flagged.length ? `${flagged.length} ${flagged.length === 1 ? 'is' : 'are'} outside the usual range, so your doctor may bring ${flagged.length === 1 ? 'it' : 'them'} up.` : 'All of them are in the usual range.'}`} art={<LabArt className="w-full" />}>
          <HeadButton href="/dashboard/messaging" edge="var(--sky-dark)">Ask a doctor about them</HeadButton>
        </PageHead>

        {flagged.length > 0 && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {flagged.map((l) => {
              const vd = verdict(l);
              return (
                <section key={l.testName} className="rounded-[22px] border-2 border-[var(--sun)] bg-[#FFF8E1] p-5" style={{ boxShadow: '0 5px 0 var(--sun-dark)' }}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[14px] font-black text-[#9A6B00]">{vd === 'low' ? 'A little low' : 'A little high'}</p>
                      <h2 className="text-[22px] font-black tracking-[-0.02em]">{l.testName}</h2>
                    </div>
                    <p className="tnum text-right text-[28px] font-black leading-none">{num(l.result)}<span className="block text-[13px] font-extrabold text-[var(--muted)]">{unit(l.result)}</span></p>
                  </div>
                  <RangeBar l={l} />
                  <p className="mt-2 text-[14px] font-bold text-[var(--ink-2)]">Usual range {l.normalRange}. Ordered by {l.orderedBy} on {fmtDate(l.date, { day: 'numeric', month: 'long' })}.</p>
                </section>
              );
            })}
          </div>
        )}

        <Card>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-[20px] font-black tracking-[-0.02em]">{tab === 'latest' ? 'Latest results' : 'Every result'}</h2>
            <Tabs value={tab} onChange={setTab} items={[{ v: 'latest', label: 'Latest', count: latest.length }, { v: 'all', label: 'All', count: labs.length }]} />
          </div>
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {list.map((l, i) => {
              const vd = verdict(l);
              const h = history(l.testName);
              return (
                <li key={l.testName + l.date + i} className="rounded-[20px] border-2 border-[var(--hair)] p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-[17px] font-black">{l.testName}</p>
                      <p className="truncate text-[13px] font-bold text-[var(--muted)]">{fmtDate(l.date)}, {l.laboratory}</p>
                    </div>
                    <p className="tnum shrink-0 text-right text-[22px] font-black leading-none">{l.result.replace(unit(l.result), '').trim()}<span className="block text-[12px] font-extrabold text-[var(--muted)]">{unit(l.result)}</span></p>
                  </div>
                  <RangeBar l={l} />
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <Tag tone={vd === 'ok' ? 'leaf' : vd === 'unknown' ? 'gray' : 'sun'}>{words[vd]}</Tag>
                    <span className="text-[12.5px] font-bold text-[var(--muted)]">Usual: {l.normalRange.charAt(0).toLowerCase() + l.normalRange.slice(1)}</span>
                  </div>
                  {tab === 'latest' && h.length > 1 && (
                    <p className="mt-3 rounded-[12px] bg-[var(--soft)] px-3 py-2 text-[13px] font-bold text-[var(--ink-2)]">
                      Was {h[h.length - 2].result} on {fmtDate(h[h.length - 2].date, { day: 'numeric', month: 'short' })}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        </Card>

        <Card>
          <CardTitle>How to read these</CardTitle>
          <p className="text-[14.5px] font-bold text-[var(--ink-2)]">The green band is the range a lab expects for most people. A dot just outside it is common and often not a worry on its own. Your doctor reads it with the rest of your record.</p>
        </Card>
      </div>
    </DashboardLayout>
  );
}
