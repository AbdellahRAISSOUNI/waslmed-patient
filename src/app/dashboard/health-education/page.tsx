'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { BookArt } from '@/components/app/Art';
import Buddy from '@/components/fun/Buddy';
import { PageHead, Card, CardTitle, Tag, Sheet, tones, type Tone } from '@/components/app/Kit';

type Lesson = { title: string; mins: number; done?: boolean; now?: boolean; open?: boolean };
type Unit = { id: string; title: string; why: string; tone: Tone; lessons: Lesson[] };

// Lessons are picked from the sample record: asthma, thyroid and low vitamin D.
const units: Unit[] = [
  {
    id: 'asthma', title: 'Living well with asthma', why: 'Because asthma is on your record', tone: 'sky',
    lessons: [
      { title: 'What happens in your airways', mins: 3, done: true },
      { title: 'Your two inhalers, and when to use each', mins: 4, done: true },
      { title: 'Using an inhaler the right way', mins: 3, now: true },
      { title: 'Reading your peak flow', mins: 4 },
      { title: 'Your plan for a bad day', mins: 5 },
    ],
  },
  {
    id: 'thyroid', title: 'Your thyroid and levothyroxine', why: 'Because you take levothyroxine', tone: 'leaf',
    lessons: [
      { title: 'What your thyroid does', mins: 3, done: true },
      { title: 'Why it’s taken before breakfast', mins: 2, open: true },
      { title: 'What your TSH number means', mins: 3 },
    ],
  },
  {
    id: 'vitd', title: 'Vitamin D', why: 'Because your last result was low', tone: 'sun',
    lessons: [
      { title: 'Why vitamin D matters', mins: 3, open: true },
      { title: 'Sun, food and supplements', mins: 4 },
    ],
  },
];

function Node({ l, tone, i, onOpen }: { l: Lesson; tone: Tone; i: number; onOpen: () => void }) {
  const t = tones[tone];
  const locked = !l.done && !l.now && !l.open;
  const offset = [0, 46, 70, 46, 0][i % 5];
  return (
    <li className="relative flex items-center gap-4" style={{ marginLeft: offset }}>
      <button
        onClick={onOpen}
        disabled={locked}
        aria-label={`${l.title}${l.done ? ', done' : l.now ? ', up next' : l.open ? ', ready to start' : ', locked'}`}
        className="relative grid h-[62px] w-[62px] shrink-0 place-items-center rounded-full transition-transform active:translate-y-[3px] disabled:cursor-not-allowed"
        style={{ background: locked ? '#E3E9EE' : l.done ? t.bg : '#fff', boxShadow: `0 5px 0 ${locked ? '#C9D3DB' : t.edge}`, border: l.now || l.open ? `4px solid ${t.bg}` : undefined }}
      >
        {l.done ? (
          <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        ) : l.now || l.open ? (
          <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden><path d="M8 5.5v13l10.5-6.5z" fill={t.bg} /></svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden><rect x="5.5" y="10.5" width="13" height="9.5" rx="2.5" fill="#A8B3BC" /><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" fill="none" stroke="#A8B3BC" strokeWidth="2.6" /></svg>
        )}
        {l.now && <span className="absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-[10px] px-2.5 py-1 text-[12px] font-black text-white" style={{ background: t.bg }}>Up next</span>}
      </button>
      <div className="min-w-0">
        <p className={`text-[15px] font-black leading-tight ${locked ? 'text-[var(--muted)]' : ''}`}>{l.title}</p>
        <p className="text-[13px] font-bold text-[var(--muted)]">{l.mins} min</p>
      </div>
    </li>
  );
}

export default function LearnPage() {
  const [open, setOpen] = useState<{ u: Unit; l: Lesson } | null>(null);
  const [topic, setTopic] = useState('');
  const [asked, setAsked] = useState<{ kind: 'busy' | 'ok' | 'err'; text: string } | null>(null);
  const all = units.flatMap((u) => u.lessons);
  const done = all.filter((l) => l.done).length;

  const ask = async () => {
    if (!topic.trim()) return;
    setAsked({ kind: 'busy', text: 'Making your lesson…' });
    try {
      const r = await fetch('/api/ai/health-education', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contentType: 'article', topic, additionalInfo: '' }) });
      if (!r.ok) throw new Error();
      setAsked({ kind: 'ok', text: `Your lesson on “${topic}” is ready at the top of this page.` });
      setTopic('');
    } catch {
      setAsked({ kind: 'err', text: 'The lesson could not be made right now. Your topic is kept, so try again in a moment.' });
    }
  };

  return (
    <DashboardLayout title="Learn">
      <div className="mx-auto max-w-[1120px] space-y-6 px-4 py-6 sm:px-8 lg:py-8">
        <PageHead tone="grape" title="Learn about your health" sub="Short lessons picked from your own record. A few minutes a day, at your pace." art={<BookArt />} />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="space-y-6">
            {units.map((u) => {
              const t = tones[u.tone];
              const n = u.lessons.filter((l) => l.done).length;
              return (
                <section key={u.id} className="chunk overflow-hidden">
                  <header className="flex items-center gap-4 px-5 py-4 text-white" style={{ background: t.bg }}>
                    <div className="min-w-0 flex-1">
                      <p className="text-[13px] font-extrabold text-white/85">{u.why}</p>
                      <h2 className="text-[21px] font-black leading-tight tracking-[-0.02em]">{u.title}</h2>
                    </div>
                    <span className="shrink-0 rounded-full bg-white/20 px-3 py-1 text-[13px] font-black tnum">{n} of {u.lessons.length}</span>
                  </header>
                  <div className="h-2" style={{ background: t.soft }}>
                    <div className="h-full" style={{ width: `${(n / u.lessons.length) * 100}%`, background: t.edge }} />
                  </div>
                  <ol className="space-y-7 px-5 pb-6 pt-10">
                    {u.lessons.map((l, i) => (
                      <Node key={l.title} l={l} tone={u.tone} i={i} onOpen={() => setOpen({ u, l })} />
                    ))}
                  </ol>
                </section>
              );
            })}
          </div>

          <div className="space-y-6">
            <Card>
              <div className="flex items-center gap-4">
                <Buddy pose="cheer" className="w-[86px] shrink-0" />
                <div>
                  <p className="text-[30px] font-black leading-none tnum">{done}<span className="text-[18px] text-[var(--muted)]"> of {all.length}</span></p>
                  <p className="mt-1 text-[14px] font-bold text-[var(--muted)]">lessons done</p>
                </div>
              </div>
              <div className="mt-4 flex gap-1.5" aria-hidden>
                {all.map((l, i) => <span key={i} className="h-2.5 flex-1 rounded-full" style={{ background: l.done ? 'var(--leaf)' : '#E3E9EE' }} />)}
              </div>
            </Card>

            <Card>
              <CardTitle>Ask for a lesson</CardTitle>
              <p className="text-[14px] font-bold text-[var(--ink-2)]">Name something you want to understand, and a short lesson is made for you.</p>
              <form onSubmit={(e) => { e.preventDefault(); ask(); }} className="mt-4 space-y-3">
                <label htmlFor="topic" className="sr-only">Topic</label>
                <input id="topic" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="For example, sleeping with asthma" className="w-full rounded-[14px] border-2 border-[var(--hair)] px-3.5 py-3 text-[15px] font-bold outline-none placeholder:text-[#A8B3BC] focus:border-[var(--grape)]" />
                <button type="submit" disabled={!topic.trim() || asked?.kind === 'busy'} className="btn3d w-full px-5 py-3 text-[15px] text-white disabled:opacity-50" style={{ background: 'var(--grape)', ['--edge' as string]: 'var(--grape-dark)' }}>
                  {asked?.kind === 'busy' ? 'Making your lesson…' : 'Make my lesson'}
                </button>
              </form>
              {asked && asked.kind !== 'busy' && <p role="status" className="mt-3 text-[13.5px] font-extrabold" style={{ color: asked.kind === 'ok' ? 'var(--leaf-dark)' : 'var(--berry-dark)' }}>{asked.text}</p>}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {['Exercise and asthma', 'Ramadan and my medicines', 'Dust mites at home'].map((s) => (
                  <button key={s} onClick={() => setTopic(s)} className="rounded-full border-2 border-[var(--hair)] px-3 py-1.5 text-[13px] font-extrabold text-[var(--ink-2)] hover:border-[var(--grape)]">{s}</button>
                ))}
              </div>
            </Card>

            <Card pad="p-4">
              <p className="text-[13px] font-bold text-[var(--muted)]">Lessons explain. Your doctor decides. If a lesson and your doctor disagree, follow your doctor.</p>
            </Card>
          </div>
        </div>
      </div>

      <Sheet open={!!open} onClose={() => setOpen(null)} title={open?.l.title || ''}>
        {open && (
          <div>
            <div className="flex flex-wrap gap-2">
              <Tag tone={open.u.tone}>{open.u.title}</Tag>
              <Tag tone="gray">{open.l.mins} min</Tag>
            </div>
            <p className="mt-4 text-[15px] font-bold text-[var(--ink-2)]">{open.l.done ? 'You finished this lesson. Open it again any time to read it over.' : 'This lesson is next on your path. It takes a few minutes and ends with three quick questions.'}</p>
            <button onClick={() => setOpen(null)} className="btn3d btn-leaf mt-5 w-full px-5 py-3.5 text-[16px] text-white">{open.l.done ? 'Read it again' : 'Start the lesson'}</button>
          </div>
        )}
      </Sheet>
    </DashboardLayout>
  );
}
