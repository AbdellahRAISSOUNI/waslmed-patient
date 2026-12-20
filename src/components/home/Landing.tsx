'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Wordmark } from '@/components/brand/Mark';
import Buddy from '@/components/fun/Buddy';
import Pass from '@/components/fun/Pass';
import { Trophy, Sparkle } from '@/components/fun/Scenes';
import { HeroWorld, DeskScene, ShieldArt, KeyArt, CalendarArt, StethoscopeArt, ClipboardArt, Sticker, CtaHills } from '@/components/fun/World';
import { IcFlame, IcCheck, IcPill, IcLung, IcDrop, IcVisits, IcRecord, IcDoctor, IcLock } from '@/components/fun/Icons';
import { medicines } from '@/lib/demo';

/* ------------------------------------------------------------------ header */

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#D6E8F8] bg-[#EAF4FE]/95 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center gap-8 px-5 sm:px-8">
        <Link href="/" aria-label="WaslMed home"><Wordmark /></Link>
        <nav className="hidden items-center gap-7 text-[15px] font-extrabold text-[var(--ink-2)] md:flex" aria-label="Main">
          <a href="#how" className="hover:text-[var(--ink)]">How it works</a>
          <a href="#privacy" className="hover:text-[var(--ink)]">Privacy</a>
          <a href="#doctors" className="hover:text-[var(--ink)]">For doctors</a>
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <Link href="/login" className="hidden px-3 text-[15px] font-extrabold text-[var(--sky-dark)] sm:block">Sign in</Link>
          <Link href="/register" className="btn3d btn-leaf whitespace-nowrap px-4 py-2.5 text-[15px] sm:px-5">Get started</Link>
        </div>
      </div>
    </header>
  );
}

/* -------------------------------------------------------------------- hero */

function Cloud({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 120 52" className={className} aria-hidden>
      <path d="M22 50h80a18 18 0 0 0 0-36 26 26 0 0 0-48-6A20 20 0 0 0 22 50z" fill="#fff" />
    </svg>
  );
}

function Bubble({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <span className={`absolute grid h-[62px] w-[62px] place-items-center rounded-full border-2 border-[#D6E8F8] bg-white shadow-[0_5px_0_#D6E8F8] ${className}`}>
      {children}
    </span>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#EAF4FE]">
      {/* the world: a morning over the hills, the town and its clinic */}
      <HeroWorld className="pointer-events-none absolute inset-0 h-full w-full" />

      <div className="relative mx-auto grid max-w-[1200px] items-center gap-6 px-5 pb-[190px] pt-12 sm:px-8 sm:pb-[270px] lg:grid-cols-[1fr_1.02fr] lg:pt-16">
        {/* words */}
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#D6E8F8] bg-white px-3.5 py-1.5 text-[14px] font-extrabold text-[var(--ink-2)] shadow-[0_3px_0_#D6E8F8]">
            <Trophy className="h-5 w-5" />
            1st Regional Prize, INNOVA HUB 2025
          </span>
          <h1 className="mx-auto mt-6 max-w-[600px] text-[48px] font-black leading-[.98] tracking-[-0.04em] text-[var(--ink)] sm:text-[66px] lg:mx-0 lg:text-[78px]">
            Your medical record, one scan away.
          </h1>
          <p className="mx-auto mt-6 max-w-[480px] text-[18px] font-bold leading-relaxed text-[var(--ink-2)] sm:text-[19px] lg:mx-0">
            Keep your allergies, medicines and visits in one place that belongs to you. Show your pass at the clinic, and the doctor sees what you allow.
          </p>
          <div className="mx-auto mt-8 flex max-w-[460px] flex-col gap-4 sm:flex-row lg:mx-0">
            <Link href="/register" className="btn3d btn-leaf flex-1 whitespace-nowrap px-6 py-4 text-[16px]">Create my health pass</Link>
            <Link href="#doctors" className="btn3d btn-white whitespace-nowrap px-6 py-4 text-[16px] text-[var(--sky-dark)]">I&apos;m a doctor</Link>
          </div>
        </div>

        {/* scene */}
        <div className="relative mx-auto h-[400px] w-full max-w-[560px] sm:h-[500px] lg:h-[560px]">
          <div className="absolute left-1/2 top-0 h-[560px] w-[560px] origin-top -translate-x-1/2 scale-[.7] sm:scale-[.88] lg:scale-100">
            <span className="absolute left-1/2 top-[44%] h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/30" />
            <span className="absolute left-1/2 top-[44%] h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/45" />
            <span className="absolute left-1/2 top-[44%] h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/60" />
            <svg viewBox="0 0 560 560" className="absolute inset-0" aria-hidden>
              <Sparkle x={74} y={110} s={1.3} />
              <Sparkle x={500} y={70} s={1} c="var(--grape)" />
              <Sparkle x={522} y={330} s={0.8} c="var(--berry)" />
              <path d="M138 300c-40-90 30-200 140-214" stroke="#B9D8F5" strokeWidth="4" strokeDasharray="2 12" strokeLinecap="round" fill="none" />
              <path d="M430 150c60 70 40 190-50 240" stroke="#B9D8F5" strokeWidth="4" strokeDasharray="2 12" strokeLinecap="round" fill="none" />
            </svg>

            {/* the phone with the pass */}
            <div className="absolute left-[50%] top-[42%] w-[300px] -translate-x-1/2 -translate-y-1/2 rotate-[6deg]">
              <div className="rounded-[44px] bg-[var(--ink)] p-[10px] shadow-[0_30px_60px_-24px_rgba(26,108,194,.55)]">
                <div className="relative rounded-[35px] bg-[#F3F7F9] px-3 pb-5 pt-10">
                  <span className="absolute left-1/2 top-[14px] h-[20px] w-[80px] -translate-x-1/2 rounded-full bg-[var(--ink)]" />
                  <Pass compact />
                  <p className="mt-4 text-center text-[13px] font-extrabold text-[var(--muted)]">Show this at the front desk</p>
                </div>
              </div>
            </div>

            {/* things the pass carries, floating around it */}
            <Sticker kind="pill" className="absolute left-[40px] top-[150px] w-[78px] -rotate-6" />
            <Sticker kind="heart" className="absolute right-[30px] top-[86px] w-[74px] rotate-6" />
            <Sticker kind="drop" className="absolute right-[6px] top-[290px] w-[68px]" />
            <Sticker kind="star" className="absolute left-[100px] top-[30px] w-[60px] rotate-12" />

            <Buddy pose="cheer" look={1} className="absolute bottom-[-70px] left-[-14px] w-[150px] sm:bottom-[-34px] sm:left-[6px] sm:w-[220px]" />

            <div className="chunk absolute right-[10px] top-[420px] flex items-center gap-2.5 px-3.5 py-2.5 shadow-[0_8px_20px_-12px_rgba(29,43,54,.3)]">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--leaf)] text-white"><IcCheck className="h-5 w-5" /></span>
              <div>
                <p className="text-[14px] font-black leading-tight">Dr. Benali scanned</p>
                <p className="text-[12.5px] font-bold text-[var(--muted)]">Clinique Agdal, 10:42</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ what it holds */

function Holds() {
  const items: [React.ReactNode, string][] = [
    [<span key="a" className="grid h-8 w-8 place-items-center rounded-full bg-[var(--berry)] text-[17px] font-black text-white">!</span>, 'Allergies'],
    [<IcPill key="p" className="h-8 w-8" />, 'Medicines'],
    [<IcLung key="l" className="h-8 w-8" />, 'Conditions'],
    [<IcVisits key="v" className="h-8 w-8" />, 'Visits'],
    [<IcRecord key="r" className="h-8 w-8" />, 'Lab results'],
    [<IcDoctor key="d" className="h-8 w-8" />, 'Your doctors'],
  ];
  return (
    <section id="how" className="mx-auto max-w-[1200px] px-5 pb-8 pt-16 text-center sm:px-8 sm:pt-20">
      <h2 className="text-[26px] font-black tracking-[-0.02em] sm:text-[30px]">Everything a doctor asks for, already filled in.</h2>
      <ul className="mt-8 flex flex-wrap justify-center gap-3">
        {items.map(([icon, label]) => (
          <li key={label} className="chunk flex items-center gap-2.5 rounded-[18px] py-2 pl-2.5 pr-4 text-[16px] font-black">
            {icon}
            {label}
          </li>
        ))}
      </ul>
    </section>
  );
}

/* --------------------------------------------------------------- features */

type Tone = { bg: string; ink: string; dot: string; edge: string; glow: string };
const tones: Record<'sky' | 'leaf' | 'sun' | 'berry', Tone> = {
  sky: { bg: '#EAF4FE', ink: 'var(--sky-dark)', dot: 'var(--sky)', edge: '#D2E6FA', glow: '#D9EBFD' },
  leaf: { bg: '#E9F7EB', ink: 'var(--leaf-dark)', dot: 'var(--leaf)', edge: '#CFEBD4', glow: '#D6F0DA' },
  sun: { bg: '#FFF4DA', ink: '#C26A00', dot: '#FF9F1C', edge: '#F6E2B0', glow: '#FFE9B8' },
  berry: { bg: '#FFEDED', ink: 'var(--berry-dark)', dot: 'var(--berry)', edge: '#F8D2D3', glow: '#FFDCDD' },
};

function Feature({ id, title, body, points, art, flip = false, tone }: { id?: string; title: string; body: string; points: string[]; art: React.ReactNode; flip?: boolean; tone: Tone }) {
  return (
    <section id={id} className="mx-auto max-w-[1200px] px-3 py-3 sm:px-6">
      <div className="relative grid grid-cols-1 items-center gap-10 overflow-hidden rounded-[40px] px-6 py-12 sm:px-12 md:grid-cols-2 md:gap-14 md:py-16" style={{ background: tone.bg, boxShadow: `0 6px 0 ${tone.edge}` }}>
        <span className={`pointer-events-none absolute top-1/2 h-[560px] w-[560px] -translate-y-1/2 rounded-full ${flip ? '-right-[120px]' : '-left-[120px]'}`} style={{ background: tone.glow }} aria-hidden />
        <span className={`pointer-events-none absolute top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full ${flip ? 'right-[-30px]' : 'left-[-30px]'}`} style={{ background: tone.bg, opacity: 0.55 }} aria-hidden />
        <div className={`relative min-w-0 ${flip ? 'md:order-2' : ''}`}>{art}</div>
        <div className={`relative min-w-0 text-center md:text-left ${flip ? 'md:order-1' : ''}`}>
          <h2 className="text-balance text-[40px] font-black leading-[1.02] tracking-[-0.035em] sm:text-[52px]" style={{ color: tone.ink }}>{title}</h2>
          <p className="mx-auto mt-5 max-w-[460px] text-[18px] font-bold leading-relaxed text-[var(--ink-2)] md:mx-0">{body}</p>
          <ul className="mx-auto mt-7 max-w-[460px] space-y-3 text-left md:mx-0">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-[16px] font-extrabold text-[var(--ink)]">
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-white" style={{ background: tone.dot }}>
                  <IcCheck className="h-4 w-4" />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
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
    <div className="relative mx-auto max-w-[430px] pt-20">
      <ShieldArt className="absolute -left-14 top-2 z-0 hidden w-[170px] -rotate-[10deg] sm:block" />
      <KeyArt className="absolute -bottom-9 -right-10 z-20 hidden w-[104px] rotate-[14deg] sm:block" />
      <Buddy pose="hold" look={1} className="absolute -top-1 right-8 z-0 w-[130px]" />
      <div className="chunk relative z-10 p-2 shadow-[0_18px_40px_-24px_rgba(42,146,54,.5)]">
        <div className="flex items-center gap-3 rounded-[16px] bg-[var(--sky-soft)] p-3.5">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[var(--sky)] text-[15px] font-black text-white">NT</span>
          <div className="flex-1">
            <p className="text-[15px] font-black leading-snug">Dr. Nadia Tazi wants to see your record</p>
            <p className="text-[13px] font-bold text-[var(--muted)]">Pulmonologist, until 31 Dec</p>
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
                <p className="text-[13px] font-bold text-[var(--muted)]">{sub}</p>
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
    <div className="relative mx-auto max-w-[440px] pb-6">
      <CalendarArt className="absolute -left-20 -top-2 z-0 hidden w-[180px] -rotate-[9deg] sm:block" />
      <div className="chunk relative z-10 p-6 text-center shadow-[0_18px_40px_-24px_rgba(194,106,0,.5)]">
        <div className="relative mx-auto h-28 w-28">
          <span className="absolute -inset-2 rounded-full bg-[#FFF4DA]" />
          <span className="absolute inset-1 rounded-full bg-[#FFEBC7]" />
          <span className="absolute inset-5 rounded-full bg-[#FFDDA3]" />
          <IcFlame className="relative h-28 w-28" />
        </div>
        <p className="mt-4 text-[56px] font-black leading-none tracking-[-0.04em] text-[#F08A00]">23</p>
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
            <p className="text-[13px] font-bold text-[var(--muted)]">2 puffs at 21:00</p>
          </div>
          <span className="btn3d btn-sky px-3.5 py-2 text-[13px]">Taken</span>
        </div>
      </div>
      <Buddy pose="cheer" className="absolute -right-10 -top-10 z-20 hidden w-[130px] sm:block" />
    </div>
  );
}

function DoctorView() {
  return (
    <div className="relative mx-auto max-w-[470px]">
      <ClipboardArt className="absolute -bottom-10 -left-14 z-0 hidden w-[130px] -rotate-[14deg] sm:block" />
      <StethoscopeArt className="absolute -right-20 -top-4 z-20 hidden w-[140px] rotate-[8deg] sm:block" />
      <div className="chunk relative z-10 overflow-hidden shadow-[0_18px_40px_-24px_rgba(217,58,64,.5)]">
        <div className="flex items-center gap-2 border-b-2 border-[var(--hair)] bg-[var(--soft)] px-4 py-2.5">
          <span className="h-3 w-3 rounded-full bg-[#FF8A8D]" />
          <span className="h-3 w-3 rounded-full bg-[var(--sun)]" />
          <span className="h-3 w-3 rounded-full bg-[#7FD18A]" />
          <span className="ml-3 truncate text-[13px] font-extrabold text-[var(--muted)]">Clinique Agdal, consultation room 2</span>
        </div>
        <div className="flex items-center gap-3 border-b-2 border-[var(--hair)] px-5 py-4">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-[var(--grape)] text-[14px] font-black text-white">SI</span>
          <div className="flex-1">
            <p className="text-[16px] font-black">Salma Idrissi, 35</p>
            <p className="text-[13px] font-bold text-[var(--muted)]">Scanned at 10:42</p>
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
                  <p className="text-[13px] font-bold text-[var(--muted)]">{s as string}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------- in your pocket */

function Phone({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`w-[250px] shrink-0 rounded-[40px] bg-[var(--ink)] p-[9px] shadow-[0_30px_50px_-24px_rgba(20,10,60,.6)] ${className}`}>
      <div className="relative h-[500px] overflow-hidden rounded-[32px] bg-white">
        <span className="absolute left-1/2 top-[10px] z-20 h-[18px] w-[70px] -translate-x-1/2 rounded-full bg-[var(--ink)]" />
        {children}
      </div>
    </div>
  );
}

function TodayScreen() {
  const nodes = [
    { t: 'Levothyroxine', s: '07:04', x: 10, done: true },
    { t: 'Vitamin D3', s: '08:41', x: -18, done: true },
    { t: 'Dr. Benali', s: '10:42', x: 0, done: true },
    { t: 'Budesonide', s: '21:00', x: 22, done: false },
  ];
  return (
    <div className="px-4 pt-10">
      <div className="flex items-center justify-between">
        <p className="text-[20px] font-black">Today</p>
        <span className="inline-flex items-center gap-1 text-[15px] font-black text-[#F08A00]"><IcFlame className="h-5 w-5" />23</span>
      </div>
      <div className="mt-3 rounded-[16px] bg-[var(--leaf)] p-3 text-white" style={{ boxShadow: '0 4px 0 var(--leaf-dark)' }}>
        <p className="text-[12px] font-extrabold text-white/80">Friday</p>
        <p className="text-[16px] font-black">4 of 5 done</p>
        <div className="mt-2 grid grid-cols-5 gap-1">
          {[0, 1, 2, 3, 4].map((i) => <span key={i} className={`h-2 rounded-full ${i < 4 ? 'bg-white' : 'bg-white/30'}`} />)}
        </div>
      </div>
      <ol className="mt-5 space-y-4">
        {nodes.map((n) => (
          <li key={n.t} className="flex items-center gap-3" style={{ paddingLeft: 40 + n.x }}>
            <span
              className={`grid h-11 w-11 shrink-0 place-items-center rounded-full ${n.done ? 'bg-[var(--leaf)] text-white' : 'border-[3px] border-[var(--sky)] bg-white'}`}
              style={{ boxShadow: `0 4px 0 ${n.done ? 'var(--leaf-dark)' : 'var(--sky-dark)'}` }}
            >
              {n.done ? <IcCheck className="h-5 w-5" /> : <IcPill className="h-6 w-6" />}
            </span>
            <div>
              <p className="text-[13px] font-black leading-tight">{n.t}</p>
              <p className="text-[11.5px] font-bold text-[var(--muted)]">{n.s}</p>
            </div>
          </li>
        ))}
      </ol>
      <Buddy pose="wave" className="absolute bottom-3 right-2 w-[78px]" />
    </div>
  );
}

function PassScreen() {
  return (
    <div className="flex h-full flex-col bg-[#F3F7F9] px-3 pt-11">
      <p className="px-1 text-[20px] font-black">Health pass</p>
      <div className="mt-3 h-[196px] w-full">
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
      <p className="text-[12.5px] font-bold text-[var(--muted)]">Friday 18 December</p>
      <ul className="mt-4 space-y-2.5">
        {medicines.map((m) => (
          <li key={m.name} className="flex items-center gap-3 rounded-[16px] border-2 border-b-4 border-[var(--hair)] p-2.5">
            <IcPill className="h-8 w-8 shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-black leading-tight">{m.name.replace(' inhaler', '')}</p>
              <p className="truncate text-[11.5px] font-bold text-[var(--muted)]">{m.dose}</p>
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
        <p className="text-[13px] font-black text-[#C26A00]">Nabd will remind you at 21:00</p>
        <p className="text-[11.5px] font-bold text-[#8A6420]">Rinse your mouth after the inhaler.</p>
      </div>
    </div>
  );
}

function Pocket() {
  return (
    <section className="mx-auto max-w-[1200px] px-3 py-3 sm:px-6">
      <div className="relative overflow-hidden rounded-[40px] bg-[var(--grape)] px-4 pb-14 pt-14 sm:px-10 md:pb-16 md:pt-16" style={{ boxShadow: '0 8px 0 var(--grape-dark)' }}>
        <svg viewBox="0 0 1200 600" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden preserveAspectRatio="xMidYMid slice">
          <g fill="#fff">
            <circle cx="600" cy="470" r="420" opacity=".05" />
            <circle cx="600" cy="470" r="320" opacity=".06" />
            <circle cx="600" cy="470" r="220" opacity=".08" />
          </g>
          <g fill="#fff" opacity=".22">
            {Array.from({ length: 60 }).map((_, i) => {
              const x = (i * 197) % 1200;
              const y = (i * 131) % 600;
              return <circle key={i} cx={x} cy={y} r={i % 5 === 0 ? 3 : 1.8} />;
            })}
          </g>
          <Sparkle x={110} y={90} s={1.4} c="var(--sun)" />
          <Sparkle x={1090} y={120} s={1.1} c="#fff" />
          <Sparkle x={1040} y={500} s={0.9} c="var(--sun)" />
          <Sparkle x={160} y={480} s={0.8} c="#fff" />
          <ellipse cx="600" cy="590" rx="460" ry="34" fill="#4A2FB0" opacity=".35" />
        </svg>
        <Sticker kind="check" className="pointer-events-none absolute left-[7%] top-[46%] hidden w-[86px] -rotate-12 md:block" />
        <Sticker kind="pill" className="pointer-events-none absolute right-[7%] top-[40%] hidden w-[84px] rotate-12 md:block" />
        <Sticker kind="heart" className="pointer-events-none absolute left-[4%] top-[72%] hidden w-[64px] -rotate-6 md:block" />
        <div className="relative text-center text-white">
          <h2 className="mx-auto max-w-[700px] text-balance text-[40px] font-black leading-[1.02] tracking-[-0.035em] sm:text-[52px]">Your whole day, in your pocket.</h2>
          <p className="mx-auto mt-4 max-w-[480px] text-[18px] font-bold text-white/85">What to take, what&apos;s next and your pass, one tap apart.</p>
        </div>
        <div className="relative mt-12 flex snap-x snap-mandatory items-end gap-6 md:items-start overflow-x-auto px-2 pb-4 md:justify-center md:overflow-visible">
          <Phone className="snap-center md:translate-y-6 md:-rotate-[4deg]"><TodayScreen /></Phone>
          <Phone className="snap-center md:scale-[1.06]"><PassScreen /></Phone>
          <Phone className="snap-center md:translate-y-6 md:rotate-[4deg]"><MedsScreen /></Phone>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- closing */

function Cta() {
  return (
    <section className="px-3 pb-10 pt-16 sm:px-6">
      <div className="relative mx-auto max-w-[1188px] overflow-hidden rounded-[40px] bg-[var(--leaf)] px-6 pt-16 text-center text-white sm:pt-20" style={{ boxShadow: '0 8px 0 var(--leaf-dark)' }}>
        <svg viewBox="0 0 1200 500" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden preserveAspectRatio="xMidYMid slice">
          <Sparkle x={150} y={110} s={1.5} c="var(--sun)" />
          <Sparkle x={1040} y={90} s={1.2} c="#fff" />
          <Sparkle x={250} y={330} s={0.8} c="#fff" />
          <circle cx="1100" cy="250" r="7" fill="#fff" opacity=".5" />
          <circle cx="90" cy="250" r="9" fill="var(--sun)" opacity=".8" />
        </svg>
        <h2 className="relative mx-auto max-w-[660px] text-balance text-[42px] font-black leading-[1.02] tracking-[-0.035em] sm:text-[60px]">Make your health pass today.</h2>
        <p className="relative mx-auto mt-4 max-w-[460px] text-[18px] font-bold text-white/90">It takes two minutes, and your record stays yours.</p>
        <Link href="/register" className="btn3d relative mt-8 inline-flex bg-white px-8 py-4 text-[17px] text-[var(--leaf-dark)]" style={{ ['--edge' as string]: 'rgba(0,0,0,.18)' }}>
          Create my health pass
        </Link>
        <CtaHills className="pointer-events-none absolute inset-x-0 bottom-0 h-[190px] w-full sm:h-[230px]" />
        <div className="relative mx-auto mt-10 flex max-w-[520px] items-end justify-center gap-1 sm:gap-2">
          <Buddy pose="wave" className="w-[100px] translate-y-5 sm:w-[150px]" look={1} />
          <Buddy pose="cheer" className="w-[130px] translate-y-3 sm:w-[190px]" />
          <Buddy pose="hold" className="w-[100px] translate-y-5 sm:w-[150px]" look={-1} />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mx-auto max-w-[1188px] px-5 pb-12 pt-6 sm:px-8">
      <div className="flex flex-col gap-10 border-t-2 border-[var(--hair)] pt-10 sm:flex-row sm:justify-between">
        <div>
          <Wordmark arabic />
          <p className="mt-3 max-w-[280px] text-[14px] font-bold text-[var(--muted)]">Your medical record, kept by you and shown with one scan.</p>
        </div>
        <div className="grid grid-cols-2 gap-12 text-[14px] font-extrabold">
          <ul className="space-y-2.5 text-[var(--ink-2)]">
            <li><a href="#how" className="hover:text-[var(--ink)]">How it works</a></li>
            <li><a href="#privacy" className="hover:text-[var(--ink)]">Privacy</a></li>
            <li><a href="#doctors" className="hover:text-[var(--ink)]">For doctors</a></li>
          </ul>
          <ul className="space-y-2.5 text-[var(--ink-2)]">
            <li><Link href="/login" className="hover:text-[var(--ink)]">Sign in</Link></li>
            <li><Link href="/register" className="hover:text-[var(--ink)]">Create my pass</Link></li>
          </ul>
        </div>
      </div>
      <div className="mt-10 flex flex-col items-start justify-between gap-2 text-[13px] font-bold text-[var(--muted)] sm:flex-row">
        <p className="inline-flex items-center gap-2"><Trophy className="h-4 w-4" />1st Regional Prize, INNOVA HUB 2025</p>
        <p>Built by Abdellah Raissouni</p>
      </div>
    </footer>
  );
}

export default function Landing() {
  return (
    <div className="min-h-screen bg-white text-[var(--ink)]">
      <Header />
      <Hero />
      <Holds />
      <Feature
        title="Skip the clipboard."
        body="At the front desk you show your pass. The doctor scans it and sees your allergies, medicines and past visits before you sit down."
        points={['No forms to fill in again', 'The code changes every minute', 'Ready before you sit down']}
        art={<DeskScene />}
        tone={tones.sky}
      />
      <Feature
        id="privacy"
        flip
        title="You decide who sees what."
        body="Share your full record with your family doctor, only your asthma notes with a specialist, and only prescriptions with your pharmacy."
        points={['Every scan asks you first', 'Access ends on the date you choose', 'Allergies always stay visible']}
        art={<Share />}
        tone={tones.leaf}
      />
      <Feature
        title="Stay on track, day after day."
        body="Nabd reminds you when a dose is due and keeps your streak going, so your doctor sees how the month really went."
        points={['A reminder for every dose', 'Peak flow in one tap each morning', 'Your streak, shared at your next visit']}
        art={<Streak />}
        tone={tones.sun}
      />
      <Feature
        id="doctors"
        flip
        title="Allergies come first."
        body="When a doctor opens your record, your allergies are the first thing on the screen, in red."
        points={['Severe allergies at the top', 'Conditions and medicines next', 'Only what the patient allowed']}
        art={<DoctorView />}
        tone={tones.berry}
      />
      <Pocket />
      <Cta />
      <Footer />
    </div>
  );
}
