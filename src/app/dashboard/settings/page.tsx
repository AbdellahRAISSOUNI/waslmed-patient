'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { GearArt } from '@/components/app/Art';
import { PageHead, Card, CardTitle, Field, Tag, Avatar } from '@/components/app/Kit';
import { patient } from '@/lib/demo';

type Profile = { name: string; email: string; phone: string; address: string };

// A switch that reads its state out loud and has a big touch area.
function Switch({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      className="relative h-8 w-[52px] shrink-0 rounded-full transition-colors"
      style={{ background: on ? 'var(--leaf)' : '#D5DDE3', boxShadow: `inset 0 -3px 0 ${on ? 'var(--leaf-dark)' : '#BAC6CF'}` }}
    >
      <span className="absolute top-1 h-6 w-6 rounded-full bg-white shadow-[0_2px_0_rgba(29,43,54,.18)] transition-all" style={{ left: on ? 24 : 4 }} />
    </button>
  );
}

function Note({ kind, children }: { kind: 'ok' | 'err'; children: string }) {
  return (
    <p role="status" className="rounded-[14px] px-3.5 py-2.5 text-[14px] font-extrabold" style={{ background: kind === 'ok' ? 'var(--leaf-soft)' : '#FFE8E9', color: kind === 'ok' ? 'var(--leaf-dark)' : 'var(--berry-dark)' }}>
      {children}
    </p>
  );
}

const sampleProfile: Profile = { name: patient.name, email: 'salma.idrissi@example.com', phone: '+212 6 61 48 20 17', address: 'Agdal, Rabat' };

function ProfileCard() {
  const { data: session, update } = useSession();
  const [p, setP] = useState<Profile>(sampleProfile);
  const [loaded, setLoaded] = useState<Profile>(sampleProfile);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    fetch('/api/user')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        const u = d?.user;
        if (!u?.name) return;
        const own = { name: u.name, email: u.email || '', phone: u.phone || '', address: u.address || '' };
        setP(own);
        setLoaded(own);
      })
      .catch(() => {});
  }, []);

  const save = async () => {
    setBusy(true);
    setMsg(null);
    // Send only what was edited, so the sample patient's details never reach a real account
    const changed = Object.fromEntries(Object.entries(p).filter(([key, value]) => value !== loaded[key as keyof Profile]));
    try {
      const r = await fetch('/api/user', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(changed) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || 'Your details could not be saved. Check your connection and try again.');
      setLoaded(p);
      if (session?.user && changed.name) await update({ ...session, user: { ...session.user, name: p.name } });
      setMsg({ kind: 'ok', text: 'Your details are saved.' });
    } catch (e) {
      setMsg({ kind: 'err', text: e instanceof Error ? e.message : 'Your details could not be saved.' });
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card>
      <CardTitle>Your details</CardTitle>
      <div className="mb-5 flex items-center gap-4 rounded-[20px] bg-[var(--soft)] p-4">
        <Avatar name={p.name || 'S I'} color="var(--grape)" size={56} />
        <div className="min-w-0">
          <p className="truncate text-[18px] font-black">{p.name}</p>
          <p className="truncate text-[14px] font-bold text-[var(--muted)]">{p.email}</p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Full name" value={p.name} onChange={(v) => setP({ ...p, name: v })} />
        <Field label="Email" type="email" value={p.email} onChange={(v) => setP({ ...p, email: v })} />
        <Field label="Phone" type="tel" value={p.phone} onChange={(v) => setP({ ...p, phone: v })} />
        <Field label="City or area" value={p.address} onChange={(v) => setP({ ...p, address: v })} />
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button onClick={save} disabled={busy} className="btn3d btn-leaf px-5 py-3 text-[15px] text-white disabled:opacity-60">
          {busy ? 'Saving…' : 'Save details'}
        </button>
        {msg && <Note kind={msg.kind}>{msg.text}</Note>}
      </div>
    </Card>
  );
}

function PasswordCard() {
  const [f, setF] = useState({ current: '', next: '', again: '' });
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const long = f.next.length >= 8;
  const same = f.next.length > 0 && f.next === f.again;

  const save = async () => {
    if (!same) return setMsg({ kind: 'err', text: 'The two new passwords are different. Type the same one twice.' });
    setBusy(true);
    setMsg(null);
    try {
      const r = await fetch('/api/user', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ currentPassword: f.current, newPassword: f.next }) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || 'Your password could not be changed.');
      setF({ current: '', next: '', again: '' });
      setMsg({ kind: 'ok', text: 'Your password is changed.' });
    } catch (e) {
      setMsg({ kind: 'err', text: e instanceof Error ? e.message : 'Your password could not be changed.' });
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card>
      <CardTitle>Password</CardTitle>
      <div className="space-y-4">
        <Field label="Current password" type="password" value={f.current} onChange={(v) => setF({ ...f, current: v })} />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="New password" type="password" value={f.next} onChange={(v) => setF({ ...f, next: v })} />
          <Field label="New password again" type="password" value={f.again} onChange={(v) => setF({ ...f, again: v })} />
        </div>
        <ul className="flex flex-wrap gap-2 text-[13px] font-extrabold">
          <li><Tag tone={long ? 'leaf' : 'gray'}>{long ? '✓ ' : ''}At least 8 characters</Tag></li>
          <li><Tag tone={same ? 'leaf' : 'gray'}>{same ? '✓ ' : ''}Both match</Tag></li>
        </ul>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button onClick={save} disabled={busy || !f.current || !long} className="btn3d btn-sky px-5 py-3 text-[15px] text-white disabled:opacity-50">
          {busy ? 'Changing…' : 'Change password'}
        </button>
        {msg && <Note kind={msg.kind}>{msg.text}</Note>}
      </div>
    </Card>
  );
}

const langs = [
  { v: 'en', label: 'English' },
  { v: 'fr', label: 'Français' },
  { v: 'ar', label: 'العربية' },
];

export default function SettingsPage() {
  const [lang, setLang] = useState('en');
  const [n, setN] = useState({ doses: true, visits: true, scans: true, messages: false });
  const rows: { k: keyof typeof n; title: string; sub: string }[] = [
    { k: 'doses', title: 'Medicine reminders', sub: 'A nudge at each dose time on your Today page.' },
    { k: 'visits', title: 'Visit reminders', sub: 'The day before and two hours before each visit.' },
    { k: 'scans', title: 'When your pass is scanned', sub: 'Who scanned it, and what they could see.' },
    { k: 'messages', title: 'New messages', sub: 'When a doctor or pharmacy writes to you.' },
  ];

  return (
    <DashboardLayout title="Settings">
      <div className="mx-auto max-w-[1120px] space-y-6 px-4 py-6 sm:px-8 lg:py-8">
        <PageHead tone="grape" title="Settings" sub="Your details, your password, and how WaslMed talks to you." art={<GearArt />} />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <div className="space-y-6">
            <ProfileCard />
            <PasswordCard />
          </div>
          <div className="space-y-6">
            <Card>
              <CardTitle>Reminders</CardTitle>
              <ul className="divide-y-2 divide-[var(--hair)]">
                {rows.map((r) => (
                  <li key={r.k} className="flex items-center gap-4 py-3.5 first:pt-0 last:pb-0">
                    <div className="min-w-0 flex-1">
                      <p className="text-[15.5px] font-black">{r.title}</p>
                      <p className="text-[13.5px] font-bold text-[var(--muted)]">{r.sub}</p>
                    </div>
                    <Switch on={n[r.k]} onChange={(v) => setN({ ...n, [r.k]: v })} label={r.title} />
                  </li>
                ))}
              </ul>
            </Card>
            <Card>
              <CardTitle>Language</CardTitle>
              <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Language">
                {langs.map((l) => (
                  <button
                    key={l.v}
                    role="radio"
                    aria-checked={lang === l.v}
                    onClick={() => setLang(l.v)}
                    className={`rounded-[16px] border-2 px-2 py-3 text-[15px] font-black transition-colors ${lang === l.v ? 'border-[var(--sky)] bg-[var(--sky-soft)] text-[var(--sky-dark)] shadow-[0_3px_0_var(--sky)]' : 'border-[var(--hair)] text-[var(--ink-2)] shadow-[0_3px_0_var(--hair)]'}`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </Card>
            <Card className="!border-[#FFD3D5]">
              <CardTitle>Leave WaslMed</CardTitle>
              <p className="text-[14px] font-bold text-[var(--ink-2)]">Download a copy of your record first. Once your account is closed, doctors can no longer scan your pass.</p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <a href="/dashboard/downloads" className="btn3d btn-white px-4 py-2.5 text-[14px]">Download my record</a>
                <button className="rounded-[14px] px-4 py-2.5 text-[14px] font-black text-[var(--berry-dark)] hover:bg-[#FFE8E9]">Close my account</button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
