'use client';

import { useEffect, useRef, useState } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import Buddy from '@/components/fun/Buddy';
import { Card, CardTitle, Tag, tones, type Tone } from '@/components/app/Kit';

type Msg = { role: 'user' | 'assistant'; text: string; list?: string[] };
type Mode = 'general' | 'symptom-check' | 'health-recommendations' | 'visit';

const modes: { v: Mode; title: string; sub: string; tone: Tone; icon: string; hint: string }[] = [
  { v: 'general', title: 'Ask anything', sub: 'About your medicines, results or record', tone: 'grape', icon: 'M12 3l2.2 5.3L19.5 10l-5.3 2.2L12 17.5l-2.2-5.3L4.5 10l5.3-1.7z', hint: 'Ask about your record…' },
  { v: 'visit', title: 'Get ready for a visit', sub: 'Questions to bring to your doctor', tone: 'sky', icon: 'M5 6h14v13H5zM5 10h14M9 3v5m6-5v5', hint: 'Which visit are you getting ready for?' },
  { v: 'symptom-check', title: 'Check a symptom', sub: 'Whether to wait, call or go now', tone: 'sun', icon: 'M12 4v8m0 4v.5M4 20h16L12 4z', hint: 'Describe what you feel and since when…' },
  { v: 'health-recommendations', title: 'Tips for me', sub: 'Small habits that fit your record', tone: 'leaf', icon: 'M12 20c-5-3.5-8-6.5-8-10a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 3.5-3 6.5-8 10z', hint: 'What would you like help with?' },
];

// A sample exchange built only from the sample record.
const start: Msg[] = [
  { role: 'user', text: 'What should I ask Dr. Tazi on Monday?' },
  {
    role: 'assistant',
    text: 'Your asthma follow-up is on Monday 21 December at 10:30. From your record, these are worth raising:',
    list: [
      'Your peak flow went from 389 to 446 over two weeks. Ask whether that changes anything.',
      'Your eosinophils were a little high on 2 December.',
      'Ask Dr. Tazi to check how you use your inhaler, as asked in the last letter.',
    ],
  },
  { role: 'user', text: 'Are any of these on my checklist already?' },
  { role: 'assistant', text: 'Two are. Your Visits page asks you to bring your inhaler and share your peak flow log.' },
];

const prompts = ['Why is my vitamin D low?', 'When do I need a refill?', 'Explain my TSH result'];

function ModeIcon({ d, tone, size = 'h-11 w-11' }: { d: string; tone: Tone; size?: string }) {
  const t = tones[tone];
  return (
    <span className={`grid shrink-0 place-items-center rounded-[14px] ${size}`} style={{ background: t.soft }}>
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
        <path d={d} fill="none" stroke={t.bg} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export default function AssistantPage() {
  const [mode, setMode] = useState<Mode>('general');
  const [msgs, setMsgs] = useState<Msg[]>(start);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [convo, setConvo] = useState<string | null>(null);
  const end = useRef<HTMLDivElement>(null);
  const m = modes.find((x) => x.v === mode)!;

  useEffect(() => { end.current?.scrollIntoView({ block: 'end' }); }, [msgs, busy]);

  const send = async (q: string) => {
    const t = q.trim();
    if (!t || busy) return;
    setMsgs((x) => [...x, { role: 'user', text: t }]);
    setText('');
    setBusy(true);
    try {
      const r = await fetch('/api/ai', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: t, conversationId: convo, conversationType: mode === 'visit' ? 'general' : mode }) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || !d.message) throw new Error();
      if (d.conversationId) setConvo(d.conversationId);
      setMsgs((x) => [...x, { role: 'assistant', text: d.message }]);
    } catch {
      setMsgs((x) => [...x, { role: 'assistant', text: 'I can’t reach the assistant right now, so your question isn’t answered yet. Try again in a moment.' }]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <DashboardLayout title="Health assistant">
      <div className="mx-auto max-w-[1120px] px-4 py-6 sm:px-8 lg:py-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-[26px] px-5 pb-5 pt-5 text-white" style={{ background: 'var(--grape)', boxShadow: '0 6px 0 var(--grape-dark)' }}>
              <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
                <circle cx="85%" cy="30%" r="90" fill="#fff" opacity=".1" />
              </svg>
              <div className="relative flex items-end gap-3">
                <div className="min-w-0 flex-1">
                  <h1 className="text-[26px] font-black leading-[1.05] tracking-[-0.03em]">Health assistant</h1>
                  <p className="mt-1.5 text-[14px] font-bold leading-snug text-white/90">Answers that know your record. It never replaces your doctor.</p>
                </div>
                <Buddy pose="wave" className="w-[78px] shrink-0" />
              </div>
            </div>

            <nav aria-label="What to ask" className="grid grid-cols-2 gap-2.5 lg:grid-cols-1">
              {modes.map((x) => (
                <button
                  key={x.v}
                  onClick={() => setMode(x.v)}
                  aria-pressed={mode === x.v}
                  className={`flex items-center gap-3 rounded-[18px] border-2 bg-white p-3 text-left transition-colors ${mode === x.v ? '' : 'border-[var(--hair)] shadow-[0_3px_0_var(--hair)] hover:bg-[var(--soft)]'}`}
                  style={mode === x.v ? { borderColor: tones[x.tone].bg, boxShadow: `0 3px 0 ${tones[x.tone].bg}` } : undefined}
                >
                  <ModeIcon d={x.icon} tone={x.tone} />
                  <span className="min-w-0">
                    <span className="block text-[14.5px] font-black leading-tight">{x.title}</span>
                    <span className="hidden text-[12.5px] font-bold leading-snug text-[var(--muted)] sm:block">{x.sub}</span>
                  </span>
                </button>
              ))}
            </nav>

            <Card pad="p-4" className="hidden lg:block">
              <CardTitle>It can see</CardTitle>
              <div className="flex flex-wrap gap-1.5">
                {['Allergies', 'Medicines', 'Conditions', 'Lab results', 'Visits'].map((s) => <Tag key={s} tone="leaf">{s}</Tag>)}
              </div>
              <p className="mt-3 text-[13px] font-bold text-[var(--muted)]">It uses only these parts of your record. Your chats stay private unless you send one to a doctor.</p>
            </Card>
          </div>

          <section className="chunk flex h-[72dvh] min-h-[480px] flex-col overflow-hidden lg:h-[calc(100dvh-64px)] lg:min-h-[520px]">
            <header className="flex items-center gap-3 border-b-2 border-[var(--hair)] px-5 py-3.5">
              <ModeIcon d={m.icon} tone={m.tone} size="h-10 w-10" />
              <div className="min-w-0 flex-1">
                <p className="text-[16px] font-black">{m.title}</p>
                <p className="truncate text-[13px] font-bold text-[var(--muted)]">{m.sub}</p>
              </div>
              <button onClick={() => { setMsgs([]); setConvo(null); }} className="rounded-[12px] px-3 py-2 text-[13.5px] font-black text-[var(--sky-dark)] hover:bg-[var(--sky-soft)]">New chat</button>
            </header>

            <div className="flex-1 space-y-4 overflow-y-auto bg-[var(--soft)] px-4 py-5 sm:px-6">
              {msgs.length === 0 && (
                <div className="mx-auto flex max-w-[360px] flex-col items-center pt-8 text-center">
                  <Buddy pose="idle" className="w-[110px]" />
                  <p className="mt-3 text-[18px] font-black">What would you like to know?</p>
                  <p className="mt-1 text-[14px] font-bold text-[var(--muted)]">Pick a question below or type your own.</p>
                </div>
              )}
              {msgs.map((x, i) =>
                x.role === 'user' ? (
                  <div key={i} className="flex justify-end">
                    <p className="max-w-[78%] rounded-[20px] rounded-br-[6px] bg-[var(--sky)] px-4 py-3 text-[15px] font-bold text-white shadow-[0_3px_0_var(--sky-dark)]">{x.text}</p>
                  </div>
                ) : (
                  <div key={i} className="flex items-end gap-2.5">
                    <span className="grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-full bg-[var(--leaf-soft)]">
                      <Buddy pose="idle" className="mt-2 w-9" />
                    </span>
                    <div className="max-w-[82%] rounded-[20px] rounded-bl-[6px] border-2 border-[var(--hair)] bg-white px-4 py-3 text-[15px] font-bold text-[var(--ink-2)] shadow-[0_3px_0_var(--hair)]">
                      <p>{x.text}</p>
                      {x.list && (
                        <ol className="mt-2.5 space-y-2">
                          {x.list.map((l, k) => (
                            <li key={l} className="flex gap-2.5">
                              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[var(--grape-soft)] text-[12.5px] font-black text-[var(--grape-dark)]">{k + 1}</span>
                              <span>{l}</span>
                            </li>
                          ))}
                        </ol>
                      )}
                    </div>
                  </div>
                ),
              )}
              {busy && (
                <div className="flex items-center gap-2.5" aria-label="The assistant is writing">
                  <span className="h-9 w-9 rounded-full bg-[var(--leaf-soft)]" />
                  <span className="flex gap-1 rounded-[18px] border-2 border-[var(--hair)] bg-white px-4 py-3.5">
                    {[0, 1, 2].map((d) => <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-[var(--grape)]" style={{ animationDelay: `${d * 120}ms` }} />)}
                  </span>
                </div>
              )}
              <div ref={end} />
            </div>

            <div className="border-t-2 border-[var(--hair)] bg-white px-4 pb-4 pt-3 sm:px-5">
              <div className="mb-3 flex gap-2 overflow-x-auto pb-1">
                {prompts.map((p) => (
                  <button key={p} onClick={() => send(p)} className="shrink-0 rounded-full border-2 border-[var(--hair)] px-3.5 py-1.5 text-[13.5px] font-extrabold text-[var(--ink-2)] hover:border-[var(--grape)] hover:text-[var(--grape-dark)]">{p}</button>
                ))}
              </div>
              <form onSubmit={(e) => { e.preventDefault(); send(text); }} className="flex items-center gap-2.5">
                <label htmlFor="ask" className="sr-only">Your question</label>
                <input id="ask" value={text} onChange={(e) => setText(e.target.value)} placeholder={m.hint} className="min-w-0 flex-1 rounded-[16px] border-2 border-[var(--hair)] bg-[var(--soft)] px-4 py-3 text-[15px] font-bold outline-none placeholder:text-[#A8B3BC] focus:border-[var(--grape)] focus:bg-white" />
                <button type="submit" disabled={!text.trim() || busy} aria-label="Send" className="btn3d grid h-12 w-12 shrink-0 place-items-center text-white disabled:opacity-50" style={{ background: 'var(--grape)', ['--edge' as string]: 'var(--grape-dark)' }}>
                  <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden><path d="M5 12h13m-5-6 6 6-6 6" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
              </form>
              {mode === 'symptom-check' && <p className="mt-2.5 text-[12.5px] font-extrabold text-[var(--berry-dark)]">If you can’t breathe, have chest pain or your lips turn blue, call 15 now.</p>}
            </div>
          </section>
        </div>
      </div>
    </DashboardLayout>
  );
}
