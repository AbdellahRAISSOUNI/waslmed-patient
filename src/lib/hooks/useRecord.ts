'use client';

import { useCallback, useEffect, useState } from 'react';
import { demoRecord, type Rec } from '@/lib/demo';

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
        setRecord({ ...demoRecord, ...data });
        setDemo(false);
      }
    } catch {
      setDemo(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  // Saves a change to the record. In sample mode the change only lives on this screen.
  const save = useCallback(async (patch: Partial<Rec>) => {
    const next = { ...record, ...patch } as Rec;
    setRecord(next);
    if (demo) return true;
    const res = await fetch('/api/medical-record', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(next),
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
