'use client';

import { useRef, useState } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { DocsArt } from '@/components/app/Art';
import { PageHead, Card, CardTitle, Tag, Tabs, type Tone, tones } from '@/components/app/Kit';

type Doc = {
  id: string;
  title: string;
  kind: 'Lab report' | 'Prescription' | 'Imaging' | 'Letter';
  from: string;
  date: string;
  pages: number;
  summary: string[];
  flags?: string[];
};

// Sample documents for the demo record. Summaries only repeat what the sample record already says.
const sample: Doc[] = [
  {
    id: 'd1', title: 'Blood test, 2 December', kind: 'Lab report', from: 'Laboratoire Agdal', date: '2 Dec 2026', pages: 2,
    summary: ['TSH, vitamin D and a full blood count.', 'TSH is 2.1, inside the usual range.', 'Dr. Benali has seen it and added a note.'],
    flags: ['Vitamin D is 24, below the usual 30 to 100.', 'Eosinophils are 0.6, a little above the usual 0.5.'],
  },
  {
    id: 'd2', title: 'Prescription, vitamin D3', kind: 'Prescription', from: 'Dr. Youssef Benali', date: '12 Nov 2026', pages: 1,
    summary: ['Vitamin D3, 1,000 IU every morning with breakfast.', 'For three months, until 12 February.', 'No refills left on this prescription.'],
  },
  {
    id: 'd3', title: 'Asthma review letter', kind: 'Letter', from: 'Dr. Nadia Tazi', date: '2 Dec 2026', pages: 1,
    summary: ['Asthma is well controlled.', 'Keep the budesonide inhaler every evening.', 'Next check on 21 December, bring the peak flow log.'],
  },
  {
    id: 'd4', title: 'Chest X-ray report', kind: 'Imaging', from: 'CHU Ibn Sina', date: '9 Mar 2024', pages: 1,
    summary: ['Taken after the March 2024 asthma attack.', 'The report notes no lasting change.'],
  },
];

const kindTone: Record<Doc['kind'], Tone> = { 'Lab report': 'sky', Prescription: 'leaf', Imaging: 'grape', Letter: 'sun' };

function DocIcon({ kind }: { kind: Doc['kind'] }) {
  const t = tones[kindTone[kind]];
  return (
    <span className="relative grid h-14 w-12 shrink-0 place-items-center rounded-[10px] border-2 bg-white" style={{ borderColor: t.bg, boxShadow: `0 3px 0 ${t.edge}` }}>
      <span className="absolute right-[-2px] top-[-2px] h-3.5 w-3.5 rounded-bl-[6px] rounded-tr-[8px]" style={{ background: t.soft, borderLeft: `2px solid ${t.bg}`, borderBottom: `2px solid ${t.bg}` }} />
      <span className="flex w-6 flex-col gap-[3px]">
        <span className="h-[3px] w-full rounded" style={{ background: t.bg }} />
        <span className="h-[3px] w-4/5 rounded" style={{ background: t.soft }} />
        <span className="h-[3px] w-full rounded" style={{ background: t.soft }} />
        <span className="h-[3px] w-3/5 rounded" style={{ background: t.soft }} />
      </span>
    </span>
  );
}

export default function DocumentsPage() {
  const [docs, setDocs] = useState<Doc[]>(sample);
  const [sel, setSel] = useState('d1');
  const [filter, setFilter] = useState<'All' | Doc['kind']>('All');
  const [drag, setDrag] = useState(false);
  const [state, setState] = useState<{ kind: 'busy' | 'ok' | 'err'; text: string } | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const doc = docs.find((d) => d.id === sel) || docs[0];
  const list = filter === 'All' ? docs : docs.filter((d) => d.kind === filter);

  const upload = async (file?: File | null) => {
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) return setState({ kind: 'err', text: 'This file is over 10 MB. Try a smaller scan or a PDF.' });
    setState({ kind: 'busy', text: `Reading ${file.name}…` });
    const fd = new FormData();
    fd.append('file', file);
    fd.append('documentType', 'other');
    fd.append('description', file.name);
    try {
      const r = await fetch('/api/ai/document-analysis', { method: 'POST', body: fd });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || 'This document could not be read.');
      const text: string = d.analysis?.summary || d.message || '';
      const added: Doc = { id: `u${Date.now()}`, title: file.name.replace(/\.[^.]+$/, ''), kind: 'Letter', from: 'You', date: 'Today', pages: 1, summary: text ? [text] : ['Added to your record.'] };
      setDocs((x) => [added, ...x]);
      setSel(added.id);
      setState({ kind: 'ok', text: `${file.name} is added to your record.` });
    } catch (e) {
      setState({ kind: 'err', text: e instanceof Error ? `${e.message} Your file was not added.` : 'Your file was not added.' });
    }
  };

  return (
    <DashboardLayout title="Documents">
      <div className="mx-auto max-w-[1120px] space-y-6 px-4 py-6 sm:px-8 lg:py-8">
        <PageHead tone="sky" title="Your documents" sub="Reports, prescriptions and letters in one place, each with a short plain summary." art={<DocsArt />} />

        <div
          onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => { e.preventDefault(); setDrag(false); upload(e.dataTransfer.files?.[0]); }}
          className={`flex flex-col items-center gap-4 rounded-[24px] border-[3px] border-dashed px-5 py-6 text-center transition-colors sm:flex-row sm:text-left ${drag ? 'border-[var(--sky)] bg-[var(--sky-soft)]' : 'border-[#C9D6E0] bg-white'}`}
        >
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-[18px] bg-[var(--sky-soft)]">
            <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden>
              <path d="M8 22a6 6 0 0 1 1-11.9A8 8 0 0 1 24.5 12 5 5 0 0 1 24 22" fill="none" stroke="var(--sky)" strokeWidth="3" strokeLinecap="round" />
              <path d="M16 27V15m-4.5 4.5L16 15l4.5 4.5" fill="none" stroke="var(--sky-dark)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[17px] font-black">Add a document</p>
            <p className="text-[14px] font-bold text-[var(--muted)]">Drop a PDF or a photo of a paper report here. Up to 10 MB.</p>
          </div>
          <input ref={input} type="file" accept=".pdf,image/*" className="hidden" onChange={(e) => upload(e.target.files?.[0])} />
          <button onClick={() => input.current?.click()} className="btn3d btn-sky shrink-0 px-5 py-3 text-[15px] text-white">Choose a file</button>
        </div>
        {state && (
          <p role="status" className="rounded-[14px] px-4 py-3 text-[14px] font-extrabold" style={{ background: state.kind === 'err' ? '#FFE8E9' : state.kind === 'ok' ? 'var(--leaf-soft)' : 'var(--sky-soft)', color: state.kind === 'err' ? 'var(--berry-dark)' : state.kind === 'ok' ? 'var(--leaf-dark)' : 'var(--sky-dark)' }}>
            {state.text}
          </p>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <Card pad="p-4 sm:p-5">
            <div className="mb-4 overflow-x-auto">
              <Tabs
                value={filter}
                onChange={setFilter}
                items={[
                  { v: 'All', label: 'All', count: docs.length },
                  { v: 'Lab report', label: 'Labs' },
                  { v: 'Prescription', label: 'Prescriptions' },
                  { v: 'Letter', label: 'Letters' },
                ]}
              />
            </div>
            <ul className="space-y-2.5">
              {list.map((d) => (
                <li key={d.id}>
                  <button
                    onClick={() => setSel(d.id)}
                    className={`flex w-full items-center gap-3.5 rounded-[18px] border-2 p-3 text-left transition-colors ${sel === d.id ? 'border-[var(--sky)] bg-[var(--sky-soft)]' : 'border-[var(--hair)] hover:bg-[var(--soft)]'}`}
                  >
                    <DocIcon kind={d.kind} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[15.5px] font-black">{d.title}</span>
                      <span className="block truncate text-[13.5px] font-bold text-[var(--muted)]">{d.from}, {d.date}</span>
                    </span>
                    {d.flags && <Tag tone="sun">{d.flags.length} to look at</Tag>}
                  </button>
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <div className="flex items-start gap-4">
              <DocIcon kind={doc.kind} />
              <div className="min-w-0 flex-1">
                <Tag tone={kindTone[doc.kind]}>{doc.kind}</Tag>
                <h2 className="mt-2 text-[22px] font-black leading-tight tracking-[-0.02em]">{doc.title}</h2>
                <p className="mt-1 text-[14px] font-bold text-[var(--muted)]">{doc.from}, {doc.date}, {doc.pages} {doc.pages === 1 ? 'page' : 'pages'}</p>
              </div>
            </div>

            <div className="mt-5 rounded-[20px] bg-[var(--soft)] p-4">
              <CardTitle>In short</CardTitle>
              <ul className="space-y-2">
                {doc.summary.map((s) => (
                  <li key={s} className="flex gap-2.5 text-[15px] font-bold text-[var(--ink-2)]">
                    <span className="mt-[7px] h-2 w-2 shrink-0 rounded-full bg-[var(--leaf)]" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            {doc.flags && (
              <div className="mt-4 rounded-[20px] border-2 p-4" style={{ borderColor: '#FFD98A', background: '#FFF8E6' }}>
                <p className="mb-2 text-[15px] font-black" style={{ color: '#A86A00' }}>Worth asking your doctor about</p>
                <ul className="space-y-1.5">
                  {doc.flags.map((f) => (
                    <li key={f} className="text-[14.5px] font-bold text-[var(--ink-2)]">{f}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-5 flex flex-wrap gap-2.5">
              <button className="btn3d btn-white px-4 py-2.5 text-[14px]">Open the file</button>
              <a href="/dashboard/messaging" className="btn3d btn-white px-4 py-2.5 text-[14px]">Send to a doctor</a>
            </div>
            <p className="mt-4 text-[13px] font-bold text-[var(--muted)]">Summaries help you read a document. Your doctor’s reading of it is the one that counts.</p>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
