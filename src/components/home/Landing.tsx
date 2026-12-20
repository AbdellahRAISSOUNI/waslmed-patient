'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Wordmark } from '@/components/brand/Mark';
import Buddy from '@/components/fun/Buddy';
import Pass from '@/components/fun/Pass';
import { Trophy } from '@/components/fun/Scenes';
import { IcFlame, IcCheck, IcPill, IcLung, IcRecord, IcPass, IcDoctor, IcLock } from '@/components/fun/Icons';
import { medicines } from '@/lib/demo';

/* ------------------------------------------------------------------ header */

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--hair)] bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] max-w-[1180px] items-center gap-9 px-5 sm:px-8">
        <Link href="/" aria-label="WaslMed home"><Wordmark /></Link>
        <nav className="hidden items-center gap-7 text-[15px] font-bold text-[var(--ink-2)] md:flex" aria-label="Main">
          <a href="#how" className="hover:text-[var(--ink)]">How it works</a>
          <a href="#privacy" className="hover:text-[var(--ink)]">Privacy</a>
          <a href="#doctors" className="hover:text-[var(--ink)]">For doctors</a>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <Link href="/login" className="hidden rounded-[12px] px-3 py-2 text-[15px] font-bold text-[var(--ink-2)] hover:text-[var(--ink)] sm:block">Sign in</Link>
          <Link href="/register" className="btn3d btn-leaf whitespace-nowrap px-4 py-2.5 text-[15px] sm:px-5">Get started</Link>
        </div>
      </div>
    </header>
  );
}

/* -------------------------------------------------------------------- hero */

// Rings that spread from the phone like a pulse, the one shape taken from the logo's heartbeat.
function PulseRings() {
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 560 580" preserveAspectRatio="xMidYMid slice" aria-hidden>
      {[120, 190, 260, 330].map((r, i) => (
        <circle key={r} cx="300" cy="300" r={r} fill="none" stroke="#fff" strokeOpacity={0.16 - i * 0.03} strokeWidth="2" />
      ))}
    </svg>
  );
}

function Hero() {
  return (
    <section className="mx-auto grid max-w-[1180px] items-center gap-12 px-5 pb-16 pt-10 sm:px-8 lg:grid-cols-[1fr_540px] lg:gap-14 lg:pb-24 lg:pt-16">
      <div>
        <p className="inline-flex items-center gap-2 text-[15px] font-bold text-[var(--ink-2)]">
          <Trophy className="h-5 w-5" />
          1st Regional Prize, INNOVA HUB 2025
        </p>
        <h1 className="mt-5 max-w-[560px] text-[44px] font-black leading-[1.02] tracking-[-0.035em] sm:text-[58px] lg:text-[64px]">
          Your medical record, one scan away.
        </h1>
        <p className="mt-6 max-w-[500px] text-[18px] font-medium leading-[1.6] text-[var(--ink-2)] sm:text-[19px]">
          Keep your allergies, medicines and visits in one place that belongs to you. Show your pass at the clinic, and the doctor sees only what you allow.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link href="/register" className="btn3d btn-leaf px-7 py-4 text-[17px]">Create my health pass</Link>
          <Link href="#doctors" className="btn3d btn-white px-7 py-4 text-[17px]">I&apos;m a doctor</Link>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[540px]">
        <div className="relative h-[520px] overflow-hidden rounded-[40px] bg-[var(--leaf)] sm:h-[580px]">
          <PulseRings />
          <div className="absolute left-1/2 top-12 w-[272px] -translate-x-1/2 rounded-[44px] bg-[var(--ink)] p-[10px] shadow-[0_40px_60px_-30px_rgba(10,40,15,.7)] sm:top-14">
            <div className="relative h-[560px] overflow-hidden rounded-[35px] bg-[#F5F8F6] px-3.5 pt-12">
              <span className="absolute left-1/2 top-[11px] h-[20px] w-[78px] -translate-x-1/2 rounded-full bg-[var(--ink)]" />
              <p className="px-1 text-[13px] font-bold text-[var(--muted)]">Good morning, Salma</p>
              <p className="px-1 text-[22px] font-black tracking-[-0.02em]">Your pass</p>
              <div className="mt-3 h-[196px] w-full">
                <div className="w-[300px] origin-top-left scale-[.746]"><Pass compact /></div>
              </div>
              <div className="rounded-[18px] border border-[var(--hair)] bg-white p-3">
                <p className="text-[12px] font-bold text-[var(--muted)]">Next visit</p>
                <p className="text-[14.5px] font-black">Dr. Nadia Tazi</p>
                <p className="text-[13px] font-semibold text-[var(--ink-2)]">Monday 22 Dec, 10:30</p>
              </div>
            </div>
          </div>
        </div>
        <Buddy pose="wave" look={1} className="absolute -bottom-6 -left-4 w-[120px] sm:-left-10 sm:w-[150px]" />
        <div className="card absolute -right-2 bottom-6 hidden w-[250px] items-center gap-3 p-3 shadow-[0_24px_40px_-24px_rgba(20,33,43,.45)] sm:-right-8 sm:flex sm:w-[270px]">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--sky)] text-[13px] font-black text-white">YB</span>
          <div className="min-w-0 flex-1">
            <p className="text-[14px] font-black leading-tight">Dr. Benali scanned your pass</p>
            <p className="text-[12.5px] font-semibold text-[var(--muted)]">Clinique Agdal, 10:42</p>
          </div>
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[var(--leaf)] text-white"><IcCheck className="h-4 w-4" /></span>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ how it works */

function Steps() {
  const steps = [
    { Icon: IcRecord, t: 'Fill in your record once', b: 'Allergies, conditions, medicines and past visits, typed in once and kept up to date.' },
    { Icon: IcPass, t: 'Show your pass', b: 'At the front desk, open WaslMed and show the code. The code changes every minute.' },
    { Icon: IcDoctor, t: 'Approve what they see', b: 'You get a request on your phone and choose which parts of your record the doctor can open, and until when.' },
  ];
  return (
    <section id="how" className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 lg:py-24">
      <h2 className="text-balance max-w-[780px] text-[34px] font-black leading-[1.08] tracking-[-0.03em] sm:text-[44px]">From sign-up to the consultation room in three steps.</h2>
      <ol className="mt-12 grid gap-5 md:grid-cols-3">
        {steps.map(({ Icon, t, b }, i) => (
          <li key={t} className="rounded-[28px] bg-[var(--surface)] p-7">
            <div className="flex items-center justify-between">
              <span className="grid h-14 w-14 place-items-center rounded-[18px] bg-white"><Icon className="h-9 w-9" /></span>
              <span className="tnum text-[15px] font-black text-[var(--muted)]">Step {i + 1}</span>
            </div>
            <h3 className="mt-6 text-[21px] font-black tracking-[-0.02em]">{t}</h3>
            <p className="mt-2 text-[16px] font-medium leading-[1.6] text-[var(--ink-2)]">{b}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ---------------------------------------------------------------- features */

function Feature({ id, title, body, note, art, flip = false }: { id?: string; title: string; body: string; note: string; art: React.ReactNode; flip?: boolean }) {
  return (
    <section id={id} className="mx-auto max-w-[1180px] px-5 sm:px-8">
      <div className="grid grid-cols-1 items-center gap-10 rounded-[36px] bg-[var(--surface)] px-6 py-12 sm:px-12 lg:grid-cols-2 lg:gap-16 lg:px-16 lg:py-16">
        <div className={`min-w-0 ${flip ? 'lg:order-2' : ''}`}>
          <h2 className="text-balance text-[32px] font-black leading-[1.08] tracking-[-0.03em] sm:text-[40px]">{title}</h2>
          <p className="mt-5 max-w-[460px] text-[18px] font-medium leading-[1.6] text-[var(--ink-2)]">{body}</p>
          <p className="mt-6 flex max-w-[460px] items-start gap-2.5 text-[15px] font-bold text-[var(--ink)]">
            <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[var(--leaf)] text-white"><IcCheck className="h-3 w-3" /></span>
            {note}
          </p>
        </div>
        <div className={`min-w-0 ${flip ? 'lg:order-1' : ''}`}>{art}</div>
      </div>
    </section>
  );
}

function Share() {
  const [on, setOn] = useState({ allergies: true, medicines: true, asthma: true, labs: false, mental: false });
  const rows: [keyof typeof on, string, string, boolean?][] = [
    ['allergies', 'Allergies', 'Always shown, for your safety', true],
    ['medicines', 'Medicines', 'What you take and why'],
    ['asthma', 'Asthma', 'Visits, inhalers, peak flow'],
    ['labs', 'Lab results', '12 results since 2021'],
    ['mental', 'Mental health', 'Only you can see this'],
  ];
  const count = Object.values(on).filter(Boolean).length;
  return (
    <div className="relative mx-auto w-full max-w-[420px]">
      <div className="card relative p-2 shadow-[0_24px_48px_-28px_rgba(20,33,43,.35)]">
        <div className="flex items-center gap-3 rounded-[16px] bg-[var(--sky-soft)] p-3.5">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[var(--sky)] text-[15px] font-black text-white">NT</span>
          <div className="flex-1">
            <p className="text-[15px] font-black leading-snug">Dr. Nadia Tazi wants to see your record</p>
            <p className="text-[13px] font-semibold text-[var(--muted)]">Pulmonologist, until 31 Dec</p>
          </div>
        </div>
        <ul className="px-2 py-1">
          {rows.map(([k, label, sub, locked]) => (
            <li key={k} className="flex items-center gap-3 border-b-2 border-[var(--soft)] py-3 last:border-0">
              <div className="flex-1">
                <p className="flex items-center gap-1.5 text-[15px] font-extrabold">
                  {label}
                  {locked && <IcLock className="h-4 w-4 text-[var(--muted)]" />}
                </p>
                <p className="text-[13px] font-semibold text-[var(--muted)]">{sub}</p>
              </div>
              <button
                role="switch"
                aria-checked={on[k]}
                aria-label={label}
                disabled={locked}
                onClick={() => setOn((s) => ({ ...s, [k]: !s[k] }))}
                className={`relative h-8 w-[54px] rounded-full transition-colors ${on[k] ? 'bg-[var(--leaf)]' : 'bg-[#DCE3E8]'} ${locked ? 'opacity-60' : ''}`}
              >
                <span className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow-[0_2px_0_rgba(0,0,0,.15)] transition-all ${on[k] ? 'left-[26px]' : 'left-1'}`} />
              </button>
            </li>
          ))}
        </ul>
        <div className="px-2 pb-2">
          <span className="btn3d btn-leaf w-full py-3 text-[15px]">Allow {count} of 5</span>
        </div>
      </div>
    </div>
  );
}

function Streak() {
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  return (
    <div className="relative mx-auto w-full max-w-[420px]">
      <div className="card relative p-6 text-center shadow-[0_24px_48px_-28px_rgba(20,33,43,.35)]">
        <IcFlame className="mx-auto h-20 w-20" />
        <p className="mt-1 text-[52px] font-black leading-none tracking-[-0.04em] text-[#E87F00]">23</p>
        <p className="text-[18px] font-black">days in a row</p>
        <div className="mt-5 grid grid-cols-7 gap-2 rounded-[18px] bg-[#FFF4DA] p-3">
          {days.map((d, i) => (
            <div key={i} className="flex flex-col items-center gap-1.5">
              <span className="text-[12px] font-extrabold text-[#B97A1E]">{d}</span>
              <span className={`grid h-9 w-9 place-items-center rounded-full ${i < 5 ? 'bg-[#FF9F1C] text-white shadow-[0_3px_0_#D97A00]' : 'bg-white'}`}>
                {i < 5 && <IcCheck className="h-4 w-4" />}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-3 rounded-[16px] border-2 border-[var(--hair)] p-3 text-left">
          <IcPill className="h-9 w-9 shrink-0" />
          <div className="flex-1">
            <p className="text-[15px] font-black">Budesonide inhaler</p>
            <p className="text-[13px] font-semibold text-[var(--muted)]">2 puffs at 21:00</p>
          </div>
          <span className="btn3d btn-sky px-3.5 py-2 text-[13px]">Taken</span>
        </div>
      </div>
    </div>
  );
}

function DoctorView() {
  return (
    <div className="relative mx-auto w-full max-w-[460px]">
      <div className="card overflow-hidden shadow-[0_24px_48px_-28px_rgba(20,33,43,.35)]">
        <div className="flex items-center gap-2 border-b-2 border-[var(--hair)] bg-[var(--soft)] px-4 py-2.5">
          <span className="h-3 w-3 rounded-full bg-[#FF8A8D]" />
          <span className="h-3 w-3 rounded-full bg-[var(--sun)]" />
          <span className="h-3 w-3 rounded-full bg-[#7FD18A]" />
          <span className="ml-3 truncate text-[13px] font-extrabold text-[var(--muted)]">Clinique Agdal, consultation room 2</span>
        </div>
        <div className="flex items-center gap-3 border-b-2 border-[var(--hair)] px-5 py-4">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-[var(--sky)] text-[14px] font-black text-white">SI</span>
          <div className="flex-1">
            <p className="text-[16px] font-black">Salma Idrissi, 35</p>
            <p className="text-[13px] font-semibold text-[var(--muted)]">Scanned at 10:42</p>
          </div>
          <span className="rounded-full bg-[var(--berry-soft)] px-3 py-1 text-[13px] font-black text-[var(--berry-dark)]">O+</span>
        </div>
        <div className="space-y-3 p-5">
          <div className="flex items-center gap-3 rounded-[16px] bg-[var(--berry)] px-4 py-3.5 text-white" style={{ boxShadow: '0 4px 0 var(--berry-dark)' }}>
            <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" aria-hidden><path d="M12 3 2 20h20z" fill="#fff" /><rect x="11" y="9" width="2" height="6" rx="1" fill="var(--berry)" /><circle cx="12" cy="17.5" r="1.2" fill="var(--berry)" /></svg>
            <div>
              <p className="text-[16px] font-black">Severe allergy: penicillin</p>
              <p className="text-[13px] font-bold text-white/85">Hives and swelling, 2017</p>
            </div>
          </div>
          {[
            [IcLung, 'Asthma, mild', 'Since 2009, last attack March 2024'],
            [IcPill, '3 daily medicines', 'Levothyroxine, vitamin D3, budesonide'],
          ].map(([Icon, t, s]) => {
            const I = Icon as typeof IcLung;
            return (
              <div key={t as string} className="flex items-center gap-3 rounded-[16px] border-2 border-[var(--hair)] px-4 py-3">
                <I className="h-8 w-8 shrink-0" />
                <div>
                  <p className="text-[15px] font-black">{t as string}</p>
                  <p className="text-[13px] font-semibold text-[var(--muted)]">{s as string}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Phone({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`w-[250px] shrink-0 rounded-[40px] bg-[var(--ink)] p-[9px] shadow-[0_30px_60px_-30px_rgba(20,33,43,.55)] ${className}`}>
      <div className="relative h-[500px] overflow-hidden rounded-[32px] bg-white">
        <span className="absolute left-1/2 top-[10px] z-20 h-[18px] w-[70px] -translate-x-1/2 rounded-full bg-[var(--ink)]" />
        {children}
      </div>
    </div>
  );
}

function TodayScreen() {
  const nodes = [
    { t: 'Levothyroxine', s: 'Taken at 07:04', done: true },
    { t: 'Vitamin D3', s: 'Taken at 08:41', done: true },
    { t: 'Clinique Agdal', s: 'Dr. Benali scanned at 10:42', done: true },
    { t: 'Budesonide', s: 'Due at 21:00', done: false },
  ];
  return (
    <div className="px-4 pt-10">
      <div className="flex items-center justify-between">
        <p className="text-[20px] font-black">Today</p>
        <span className="inline-flex items-center gap-1 text-[15px] font-black text-[#E87F00]"><IcFlame className="h-5 w-5" />23</span>
      </div>
      <div className="mt-3 rounded-[16px] bg-[var(--leaf)] p-3 text-white">
        <p className="text-[12px] font-bold text-white/85">Friday 18 December</p>
        <p className="text-[16px] font-black">4 of 5 done</p>
        <div className="mt-2 grid grid-cols-5 gap-1">
          {[0, 1, 2, 3, 4].map((i) => <span key={i} className={`h-1.5 rounded-full ${i < 4 ? 'bg-white' : 'bg-white/30'}`} />)}
        </div>
      </div>
      <ol className="relative mt-5">
        <span aria-hidden className="absolute bottom-6 left-[15px] top-4 w-[2px] rounded-full bg-[var(--hair)]" />
        {nodes.map((n) => (
          <li key={n.t} className="relative flex items-start gap-3 pb-4 last:pb-0">
            <span className={`relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full ${n.done ? 'bg-[var(--leaf)] text-white' : 'border-2 border-[var(--sky)] bg-white text-[var(--sky)]'}`}>
              {n.done ? <IcCheck className="h-4 w-4" /> : <span className="h-2.5 w-2.5 rounded-full bg-[var(--sky)]" />}
            </span>
            <div className="min-w-0 pt-0.5">
              <p className="text-[13px] font-black leading-tight">{n.t}</p>
              <p className={`text-[11.5px] font-semibold ${n.done ? 'text-[var(--muted)]' : 'text-[var(--sky-dark)]'}`}>{n.s}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function PassScreen() {
  return (
    <div className="flex h-full flex-col bg-[#F3F7F9] px-3 pt-11">
      <p className="px-1 text-[20px] font-black">Health pass</p>
      <div className="mt-3 h-[172px] w-full">
        <div className="w-[300px] origin-top-left scale-[.69]"><Pass compact /></div>
      </div>
      <div className="mt-4 rounded-[18px] border-2 border-[var(--hair)] bg-white p-3">
        <p className="text-[12px] font-extrabold text-[var(--muted)]">Last scan</p>
        <p className="text-[14px] font-black">Dr. Benali, Clinique Agdal</p>
        <p className="text-[12px] font-bold text-[var(--leaf-dark)]">Full record, today 10:42</p>
      </div>
      <span className="btn3d btn-sky mb-5 mt-auto w-full py-3 text-[14px]">Make the code bigger</span>
    </div>
  );
}

function MedsScreen() {
  return (
    <div className="px-4 pt-10">
      <p className="text-[20px] font-black">Medicines</p>
      <p className="text-[12.5px] font-semibold text-[var(--muted)]">Friday 18 December</p>
      <ul className="mt-4 space-y-2.5">
        {medicines.map((m) => (
          <li key={m.name} className="flex items-center gap-3 rounded-[16px] border-2 border-b-4 border-[var(--hair)] p-2.5">
            <IcPill className="h-8 w-8 shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[12.5px] font-black">{m.name.replace(' inhaler', '')}</p>
              <p className="truncate text-[11.5px] font-semibold text-[var(--muted)]">{m.dose}</p>
            </div>
            {m.state === 'taken' ? (
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[var(--leaf)] text-white"><IcCheck className="h-4 w-4" /></span>
            ) : m.state === 'due' ? (
              <span className="shrink-0 rounded-full bg-[var(--sky)] px-2.5 py-1 text-[11px] font-black text-white">21:00</span>
            ) : (
              <span className="shrink-0 rounded-full bg-[var(--soft)] px-2 py-1 text-[11px] font-black text-[var(--muted)]">SOS</span>
            )}
          </li>
        ))}
      </ul>
      <div className="mt-4 rounded-[16px] bg-[#FFF4DA] p-3">
        <p className="text-[13px] font-black text-[#A85F00]">Reminder at 21:00</p>
        <p className="text-[11.5px] font-semibold text-[#8A6420]">Rinse your mouth after the inhaler.</p>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------- in your pocket */

function Pocket() {
  return (
    <section className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 lg:py-24">
      <div className="text-center">
        <h2 className="text-balance mx-auto max-w-[640px] text-[34px] font-black leading-[1.08] tracking-[-0.03em] sm:text-[44px]">Your whole day, in your pocket.</h2>
        <p className="mx-auto mt-4 max-w-[480px] text-[18px] font-medium leading-[1.6] text-[var(--ink-2)]">What to take, what&apos;s next and your pass, one tap apart.</p>
      </div>
      <div className="-mx-5 mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-6 md:mx-0 md:items-start md:justify-center md:overflow-visible md:px-0">
        <Phone className="snap-center md:mt-10"><TodayScreen /></Phone>
        <Phone className="snap-center"><PassScreen /></Phone>
        <Phone className="snap-center md:mt-10"><MedsScreen /></Phone>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------- cta */

function Cta() {
  return (
    <section className="mx-auto max-w-[1180px] px-5 pb-16 sm:px-8 lg:pb-24">
      <div className="relative overflow-hidden rounded-[36px] bg-[var(--leaf)] px-6 py-12 text-white sm:px-12 lg:px-16 lg:py-16">
        <svg className="pointer-events-none absolute -right-20 -top-24 h-[420px] w-[420px]" viewBox="0 0 400 400" aria-hidden>
          {[80, 130, 180].map((r, i) => <circle key={r} cx="200" cy="200" r={r} fill="none" stroke="#fff" strokeOpacity={0.14 - i * 0.03} strokeWidth="2" />)}
        </svg>
        <div className="relative grid grid-cols-1 items-center gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <h2 className="text-balance max-w-[720px] text-[34px] font-black leading-[1.06] tracking-[-0.03em] sm:text-[46px]">Make your health pass today.</h2>
            <p className="mt-4 max-w-[440px] text-[18px] font-medium leading-[1.6] text-white/90">It takes two minutes, and your record stays yours.</p>
            <Link href="/register" className="btn3d mt-8 bg-white px-7 py-4 text-[17px] text-[var(--leaf-dark)]" style={{ ['--edge' as string]: '#1F7A2A' }}>Create my health pass</Link>
          </div>
          <Buddy pose="cheer" className="mx-auto w-[170px] md:w-[210px]" />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ footer */

function Footer() {
  return (
    <footer className="border-t border-[var(--hair)]">
      <div className="mx-auto grid max-w-[1180px] gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1fr_auto_auto] md:gap-16">
        <div>
          <Wordmark arabic />
          <p className="mt-3 max-w-[300px] text-[15px] font-medium leading-relaxed text-[var(--muted)]">Your medical record, kept by you and shown with one scan.</p>
        </div>
        <nav className="space-y-2.5 text-[15px] font-bold text-[var(--ink-2)]" aria-label="Product">
          <a href="#how" className="block hover:text-[var(--ink)]">How it works</a>
          <a href="#privacy" className="block hover:text-[var(--ink)]">Privacy</a>
          <a href="#doctors" className="block hover:text-[var(--ink)]">For doctors</a>
        </nav>
        <nav className="space-y-2.5 text-[15px] font-bold text-[var(--ink-2)]" aria-label="Account">
          <Link href="/login" className="block hover:text-[var(--ink)]">Sign in</Link>
          <Link href="/register" className="block hover:text-[var(--ink)]">Create my pass</Link>
        </nav>
      </div>
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="flex flex-col gap-2 border-t border-[var(--hair)] py-6 text-[14px] font-semibold text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <span className="inline-flex items-center gap-2"><Trophy className="h-4 w-4" />1st Regional Prize, INNOVA HUB 2025</span>
          <span>Built by Abdellah Raissouni</span>
        </div>
      </div>
    </footer>
  );
}

export default function Landing() {
  return (
    <div className="min-h-screen bg-white text-[var(--ink)]">
      <Header />
      <main>
        <Hero />
        <Steps />
        <div className="space-y-6">
          <Feature
            id="privacy"
            title="You decide who sees what."
            body="Share your full record with your family doctor, only your asthma notes with a specialist, and only prescriptions with your pharmacy. Access ends on the date you pick."
            note="Allergies always stay visible, so no doctor can miss them."
            art={<Share />}
          />
          <Feature
            title="Stay on track, day after day."
            body="WaslMed reminds you when a dose is due and keeps your streak going, so at your next visit the doctor sees how the month really went."
            note="Peak flow takes one tap each morning."
            art={<Streak />}
            flip
          />
          <Feature
            id="doctors"
            title="Allergies come first."
            body="When a doctor opens your record, a severe allergy is the first thing on the screen. Conditions and medicines follow, and nothing you kept private."
            note="Only what the patient allowed is shown."
            art={<DoctorView />}
          />
        </div>
        <Pocket />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
