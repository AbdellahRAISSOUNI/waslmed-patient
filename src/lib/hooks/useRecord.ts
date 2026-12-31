'use client';

import { useCallback, useEffect, useState } from 'react';
import { demoRecord, type Rec } from '@/lib/demo';

type Fields = Record<string, unknown>;

const lists = ['allergies', 'medications', 'conditions', 'surgeries', 'immunizations', 'familyHistory', 'labTests', 'visits'] as const;

// Fills the fields a stored entry doesn't have with empty text, so a half-filled record still shows.
function withBlanks(shape: object, entry: unknown): Fields {
  const out: Fields = { ...((entry as Fields) || {}) };
  for (const [key, value] of Object.entries(shape)) {
    if (value && typeof value === 'object') out[key] = withBlanks(value, out[key]);
    else if (out[key] === undefined || out[key] === null) out[key] = '';
  }
  return out;
}

// The patient's own lists never mix with the sample patient's entries.
function fromStored(data: Fields): Rec {
  const out: Fields = { ...demoRecord, ...data };
  for (const key of lists) {
    const stored = data[key];
    out[key] = Array.isArray(stored) ? stored.map((entry) => withBlanks(demoRecord[key][0], entry)) : [];
  }
  if (data.personalInfo) out.personalInfo = withBlanks(demoRecord.personalInfo, data.personalInfo);
  if (data.lifestyle) out.lifestyle = withBlanks(demoRecord.lifestyle, data.lifestyle);
  return out as Rec;
}

// Leaves out the empty fields again before a list is stored.
function toStored(patch: Partial<Rec>): Fields {
  return Object.fromEntries(Object.entries(patch).map(([key, value]) => [
    key,
    Array.isArray(value) ? value.map((entry) => Object.fromEntries(Object.entries(entry).filter(([, v]) => v !== ''))) : value,
  ]));
}

// Loads the signed-in patient's record. When the API has no record (for example with no
// database connected), it falls back to the sample record so every page still renders.
export function useRecord() {
  const [record, setRecord] = useState<Rec>(demoRecord);
  const [demo, setDemo] = useState(true);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/medical-record');
      if (!res.ok) throw new Error(String(res.status));
      const data = await res.json();
      if (data && typeof data === 'object' && !data.error) {
        setRecord(fromStored(data));
        setDemo(false);
      }
    } catch {
      setDemo(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  // Saves only the part that changed, so nothing from the sample record is ever stored.
  // In sample mode the change only lives on this screen.
  const save = useCallback(async (patch: Partial<Rec>) => {
    const next = { ...record, ...patch } as Rec;
    setRecord(next);
    if (demo) return true;
    const res = await fetch('/api/medical-record', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(toStored(patch)),
    });
    if (!res.ok) { await load(); return false; }
    return true;
  }, [record, demo, load]);

  return { record, demo, loading, save, reload: load };
}

export function fmtDate(d?: string | Date, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' }) {
  if (!d) return '';
  const date = new Date(d);
  return isNaN(date.getTime()) ? String(d) : date.toLocaleDateString('en-GB', opts);
}
