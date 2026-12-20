'use client';

import { useRef, useState } from 'react';
import QRCode from 'react-qr-code';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { DocsArt } from '@/components/app/Art';
import { PageHead, Card, CardTitle, Tag } from '@/components/app/Kit';
import { Mark, Wordmark } from '@/components/brand/Mark';
import { useRecord, fmtDate } from '@/lib/hooks/useRecord';
import { patient } from '@/lib/demo';

const PASS_URL = 'https://waslmed.app/p/WSL01934471';
type Part = 'meds' | 'conditions' | 'labs' | 'visits';

// Renders one element to an A4 or card-size PDF and downloads it.
async function toPdf(el: HTMLElement, file: string, size: 'a4' | 'card') {
  const canvas = await html2canvas(el, { scale: 2, backgroundColor: '#ffffff', useCORS: true });
  const img = canvas.toDataURL('image/png');
  if (size === 'card') {
    const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: [85.6, 54] });
    pdf.addImage(img, 'PNG', 0, 0, 85.6, 54);
    pdf.save(file);
    return;
  }
  const pdf = new jsPDF({ unit: 'mm', format: 'a4' });
  const w = 210;
  const h = (canvas.height * w) / canvas.width;
  let left = h;
  let y = 0;
  pdf.addImage(img, 'PNG', 0, y, w, h);
  left -= 297;
  while (left > 0) {
    y -= 297;
    pdf.addPage();
    pdf.addImage(img, 'PNG', 0, y, w, h);
    left -= 297;
  }
  pdf.save(file);
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[10.5px] font-extrabold text-[#7B8791]">{label}</p>
      <p className="text-[13px] font-black text-[#1D2B36]">{value}</p>
    </div>
  );
}

function SheetHead({ children }: { children: string }) {
  return <h3 className="mb-2 border-b-2 border-[#E3E9EE] pb-1.5 text-[13px] font-black text-[#1A6CC2]">{children}</h3>;
}

export default function DownloadsPage() {
  const { record } = useRecord();
  const sheet = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [parts, setParts] = useState<Record<Part, boolean>>({ meds: true, conditions: true, labs: true, visits: false });
  const [busy, setBusy] = useState<'a4' | 'card' | null>(null);
  const [err, setErr] = useState('');
  const pi = record.personalInfo;
  const ec = pi.emergencyContact;
  const meds = record.medications.filter((m) => m.status !== 'Stopped');
  const today = '18 December 2026';

  const run = async (kind: 'a4' | 'card') => {
    const el = kind === 'a4' ? sheet.current : card.current;
    if (!el) return;
    setBusy(kind);
    setErr('');
    try {
      await toPdf(el, kind === 'a4' ? 'waslmed-record-salma-idrissi.pdf' : 'waslmed-wallet-card.pdf', kind);
    } catch {
      setErr('The PDF could not be made. Try again, or use your browser’s Print instead.');
    } finally {
      setBusy(null);
    }
  };

  const toggles: { k: Part; label: string }[] = [
    { k: 'meds', label: 'Medicines' },
    { k: 'conditions', label: 'Conditions and surgery' },
    { k: 'labs', label: 'Latest lab results' },
    { k: 'visits', label: 'Notes from visits' },
  ];

  return (
    <DashboardLayout title="Downloads">
      <div className="mx-auto max-w-[1120px] space-y-6 px-4 py-6 sm:px-8 lg:py-8">
        <PageHead tone="leaf" title="Take your record with you" sub="A printable copy for a new doctor, and a wallet card with your pass for when your phone is off." art={<DocsArt />} />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          {/* The printable page, drawn as a sheet of paper */}
          <div className="rounded-[26px] bg-[#E9EEF2] p-3 sm:p-6">
            <div className="mx-auto max-w-[640px] overflow-hidden rounded-[6px] shadow-[0_18px_40px_-18px_rgba(29,43,54,.45),0_2px_0_rgba(29,43,54,.06)]">
              <div ref={sheet} className="bg-white px-6 py-7 sm:px-9 sm:py-9" style={{ color: '#1D2B36' }}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Wordmark />
                    <p className="mt-4 text-[24px] font-black leading-none tracking-[-0.02em]">{patient.name}</p>
                    <p className="mt-1.5 text-[12.5px] font-bold text-[#66737E]">Record {patient.record}, printed {today}</p>
                  </div>
                  <div className="shrink-0 rounded-[10px] border-2 border-[#E3E9EE] p-2">
                    <QRCode value={PASS_URL} size={78} fgColor="#1D2B36" />
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 rounded-[12px] bg-[#F3F7F9] p-4 sm:grid-cols-4">
                  <Row label="Born" value={fmtDate(pi.dateOfBirth)} />
                  <Row label="Blood type" value={pi.bloodType} />
                  <Row label="Height" value={`${pi.height} cm`} />
                  <Row label="Weight" value={`${pi.weight} kg`} />
                </div>

                <div className="mt-4 rounded-[12px] border-2 border-[#FF5B60] bg-[#FFF3F3] p-4">
                  <p className="text-[13px] font-black text-[#D93A40]">Allergies</p>
                  <ul className="mt-1.5 space-y-1">
                    {record.allergies.map((a) => (
                      <li key={a.allergen} className="text-[13px] font-bold">
                        <span className="font-black">{a.allergen}</span>, {a.severity.toLowerCase()}: {a.reaction.toLowerCase()}
                      </li>
                    ))}
                  </ul>
                </div>

                {parts.meds && (
                  <section className="mt-5">
                    <SheetHead>Medicines taken now</SheetHead>
                    <ul className="space-y-1.5">
                      {meds.map((m) => (
                        <li key={m.name} className="flex justify-between gap-4 text-[13px]">
                          <span className="font-black">{m.name} <span className="font-bold text-[#66737E]">{m.dosage}</span></span>
                          <span className="text-right font-bold text-[#44525E]">{m.frequency}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {parts.conditions && (
                  <section className="mt-5">
                    <SheetHead>Conditions and surgery</SheetHead>
                    <ul className="space-y-1.5 text-[13px]">
                      {record.conditions.map((c) => (
                        <li key={c.name} className="flex justify-between gap-4">
                          <span className="font-black">{c.name}</span>
                          <span className="font-bold text-[#44525E]">{c.status === 'Resolved' ? `Resolved, ${fmtDate(c.diagnosedDate)}` : `${c.status}, since ${fmtDate(c.diagnosedDate)}`}</span>
                        </li>
                      ))}
                      {record.surgeries.map((s) => (
                        <li key={s.procedure} className="flex justify-between gap-4">
                          <span className="font-black">{s.procedure}</span>
                          <span className="font-bold text-[#44525E]">{fmtDate(s.date)}, {s.hospital}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {parts.labs && (
                  <section className="mt-5">
                    <SheetHead>Latest lab results</SheetHead>
                    <ul className="grid grid-cols-1 gap-x-6 gap-y-1.5 text-[13px] sm:grid-cols-2">
                      {record.labTests.filter((l, i, a) => a.findIndex((x) => x.testName === l.testName) === i).slice(0, 6).map((l) => (
                        <li key={l.testName} className="flex justify-between gap-3">
                          <span className="font-black">{l.testName}</span>
                          <span className="font-bold text-[#44525E]">{l.result}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {parts.visits && (
                  <section className="mt-5">
                    <SheetHead>Notes from visits</SheetHead>
                    <ul className="space-y-2 text-[13px]">
                      {record.visits.map((v) => (
                        <li key={v.date}>
                          <span className="font-black">{fmtDate(v.date)}, {v.provider}</span>
                          <p className="font-bold text-[#44525E]">{v.reason}: {v.diagnosis.toLowerCase()}. {v.treatment}.</p>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                <div className="mt-6 flex items-center justify-between gap-4 border-t-2 border-[#E3E9EE] pt-4 text-[12px] font-bold text-[#66737E]">
                  <span>In an emergency: {ec.name}, {ec.relationship.toLowerCase()}, {ec.phone}</span>
                  <span className="shrink-0">Page 1</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <Card>
              <CardTitle aside={<Tag tone="sky">A4 PDF</Tag>}>Your printable record</CardTitle>
              <p className="text-[14px] font-bold text-[var(--ink-2)]">Your details and allergies are always on it. Choose what else to include.</p>
              <ul className="mt-4 space-y-2">
                {toggles.map((t) => (
                  <li key={t.k}>
                    <label className="flex cursor-pointer items-center gap-3 rounded-[14px] border-2 border-[var(--hair)] px-3.5 py-3 has-[:checked]:border-[var(--leaf)] has-[:checked]:bg-[var(--leaf-soft)]">
                      <input type="checkbox" checked={parts[t.k]} onChange={(e) => setParts({ ...parts, [t.k]: e.target.checked })} className="h-5 w-5 accent-[var(--leaf)]" />
                      <span className="text-[15px] font-black">{t.label}</span>
                    </label>
                  </li>
                ))}
              </ul>
              <button onClick={() => run('a4')} disabled={!!busy} className="btn3d btn-leaf mt-5 w-full px-5 py-3.5 text-[16px] text-white disabled:opacity-60">
                {busy === 'a4' ? 'Making your PDF…' : 'Download as PDF'}
              </button>
            </Card>

            <Card>
              <CardTitle aside={<Tag tone="grape">Card size</Tag>}>Wallet card</CardTitle>
              <div ref={card} className="relative aspect-[85.6/54] overflow-hidden rounded-[14px] p-4 text-white" style={{ background: 'var(--leaf)', boxShadow: '0 4px 0 var(--leaf-dark)' }}>
                <svg className="pointer-events-none absolute -right-10 -top-10 h-40 w-40" aria-hidden>
                  <circle cx="80" cy="80" r="70" fill="#fff" opacity=".1" />
                  <circle cx="80" cy="80" r="46" fill="#fff" opacity=".1" />
                </svg>
                <div className="relative flex h-full gap-3">
                  <div className="flex min-w-0 flex-1 flex-col">
                    <span className="flex items-center gap-1.5"><Mark className="h-5 w-auto" tone="white" /><span className="text-[14px] font-black tracking-[-0.02em]">waslmed</span></span>
                    <p className="mt-auto truncate text-[15px] font-black leading-tight">{patient.name}</p>
                    <p className="text-[11px] font-extrabold text-white/85">Blood {pi.bloodType}</p>
                    <p className="mt-1 inline-flex w-fit rounded-full bg-white px-2 py-0.5 text-[10.5px] font-black text-[#D93A40]">Allergic to penicillin</p>
                  </div>
                  <div className="self-center rounded-[10px] bg-white p-1.5">
                    <QRCode value={PASS_URL} size={70} fgColor="#1D2B36" />
                  </div>
                </div>
              </div>
              <p className="mt-3 text-[13.5px] font-bold text-[var(--muted)]">The code on the card opens the same pass. It shows your allergies first.</p>
              <button onClick={() => run('card')} disabled={!!busy} className="btn3d btn-white mt-4 w-full px-5 py-3 text-[15px] disabled:opacity-60">
                {busy === 'card' ? 'Making your card…' : 'Download the card'}
              </button>
            </Card>

            {err && <p role="alert" className="rounded-[14px] bg-[#FFE8E9] px-4 py-3 text-[14px] font-extrabold text-[var(--berry-dark)]">{err}</p>}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
