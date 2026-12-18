'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Wordmark } from '@/components/brand/Mark';
import Buddy from '@/components/fun/Buddy';
import Pass from '@/components/fun/Pass';
import { ScanScene, Trophy } from '@/components/fun/Scenes';
import { IcFlame, IcCheck, IcPill, IcLung } from '@/components/fun/Icons';

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-[var(--hair)] bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-[1180px] items-center gap-8 px-5 sm:px-8">
        <Link href="/" aria-label="WaslMed home"><Wordmark /></Link>
        <nav className="hidden items-center gap-7 text-[15px] font-extrabold text-[var(--ink-2)] md:flex" aria-label="Main">
          <a href="#how" className="hover:text-[var(--ink)]">How it works</a>
          <a href="#privacy" className="hover:text-[var(--ink)]">Privacy</a>
          <a href="#doctors" className="hover:text-[var(--ink)]">For doctors</a>
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <Link href="/login" className="hidden px-3 text-[15px] font-extrabold text-[var(--sky)] sm:block">Sign in</Link>
          <Link href="/register" className="btn3d btn-leaf whitespace-nowrap px-4 py-2.5 text-[15px] sm:px-5">Get started</Link>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-[1180px] items-center gap-10 px-5 pb-20 pt-12 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:pb-28 lg:pt-16">
        {/* illustration */}
        <div className="relative order-2 mx-auto h-[370px] w-full max-w-[540px] sm:h-[470px] lg:order-1 lg:h-[560px]">
          <div className="absolute left-1/2 top-0 h-[560px] w-[540px] origin-top -translate-x-1/2 scale-[.66] sm:scale-[.84] lg:scale-100">
          <div className="absolute left-1/2 top-[52%] h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--leaf-soft)]" />
          <svg viewBox="0 0 500 500" className="absolute left-1/2 top-[52%] w-[540px] -translate-x-1/2 -translate-y-1/2" aria-hidden>
            <path transform="translate(452 96)" d="M0-14C2-4 4-2 14 0 4 2 2 4 0 14-2 4-4 2-14 0-4-2-2-4 0-14z" fill="var(--sun)" />
            <path transform="translate(40 250) scale(.7)" d="M0-14C2-4 4-2 14 0 4 2 2 4 0 14-2 4-4 2-14 0-4-2-2-4 0-14z" fill="var(--sky)" />
            <path transform="translate(470 330) scale(.6)" d="M0-14C2-4 4-2 14 0 4 2 2 4 0 14-2 4-4 2-14 0-4-2-2-4 0-14z" fill="var(--berry)" />
          </svg>

          <div className="absolute left-1/2 top-[45%] w-[318px] -translate-x-[66%] -translate-y-1/2 -rotate-[5deg]">
            <div className="rounded-[40px] bg-[var(--ink)] p-[9px] shadow-[0_24px_50px_-20px_rgba(29,43,54,.45)]">
              <div className="rounded-[32px] bg-white px-3 pb-4 pt-8">
                <span className="absolute left-1/2 top-[18px] h-[18px] w-[72px] -translate-x-1/2 rounded-full bg-[var(--ink)]" />
                <Pass compact />
              </div>
            </div>
          </div>

          <Buddy pose="cheer" className="bob absolute bottom-[2%] right-[0%] w-[250px]" look={-1} />
          </div>

          <div className="chunk absolute left-[2%] top-[12%] flex items-center gap-2.5 px-3.5 py-2.5 lg:left-[0%]">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--leaf)] text-white"><IcCheck className="h-5 w-5" /></span>
            <div>
              <p className="text-[14px] font-black leading-tight">Dr. Benali scanned</p>
              <p className="text-[12.5px] font-bold text-[var(--muted)]">Clinique Agdal, 10:42</p>
            </div>
          </div>
          <div className="chunk absolute bottom-[14%] left-[0%] flex items-center gap-2.5 px-3.5 py-2.5">
            <IcFlame className="h-8 w-8" />
            <p className="text-[14px] font-black leading-tight">23 days<br /><span className="font-bold text-[var(--muted)]">every dose on time</span></p>
          </div>
        </div>

        {/* words */}
        <div className="order-1 text-center lg:order-2 lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-[var(--hair)] bg-white px-3.5 py-1.5 text-[14px] font-extrabold text-[var(--ink-2)]">
            <Trophy className="h-5 w-5" />
            1st Regional Prize, INNOVA HUB 2025
          </span>
          <h1 className="mx-auto mt-6 max-w-[560px] text-[46px] font-black leading-[1.02] tracking-[-0.035em] sm:text-[60px] lg:mx-0 lg:text-[68px]">
            Your medical record, one scan away.
          </h1>
          <p className="mx-auto mt-5 max-w-[470px] text-[18px] font-bold leading-relaxed text-[var(--ink-2)] lg:mx-0">
            Keep your allergies, medicines and visits in one place that belongs to you. Show your pass at the clinic, and the doctor sees what you allow.
          </p>
          <div className="mx-auto mt-8 flex max-w-[380px] flex-col gap-4 lg:mx-0">
            <Link href="/register" className="btn3d btn-leaf w-full py-4 text-[16px]">Create my health pass</Link>
            <Link href="#doctors" className="btn3d btn-white w-full py-4 text-[16px] text-[var(--sky)]">I&apos;m a doctor</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Feature({ id, title, body, art, flip = false, tint }: { id?: string; title: string; body: string; art: React.ReactNode; flip?: boolean; tint: string }) {
  return (
    <section id={id} className="mx-auto grid max-w-[1080px] items-center gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 md:gap-16 md:py-20">
      <div className={flip ? 'md:order-2' : ''}>{art}</div>
      <div className={`text-center md:text-left ${flip ? 'md:order-1' : ''}`}>
        <h2 className="text-[38px] font-black leading-[1.05] tracking-[-0.03em] sm:text-[46px]" style={{ color: tint }}>{title}</h2>
        <p className="mx-auto mt-5 max-w-[440px] text-[18px] font-bold leading-relaxed text-[var(--ink-2)] md:mx-0">{body}</p>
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
  return (
    <div className="relative mx-auto max-w-[420px] pt-16">
      <Buddy pose="idle" look={1} className="absolute -top-2 right-6 z-0 w-[120px]" />
      <div className="chunk relative z-10 p-2">
        <div className="flex items-center gap-3 rounded-[16px] bg-[var(--sky-soft)] p-3.5">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-[var(--sky)] text-[15px] font-black text-white">NT</span>
          <div className="flex-1">
            <p className="text-[15px] font-black">Dr. Nadia Tazi</p>
            <p className="text-[13px] font-bold text-[var(--muted)]">Pulmonologist, until 31 Dec</p>
          </div>
        </div>
        <ul className="px-2 py-1">
          {rows.map(([k, label, sub, locked]) => (
            <li key={k} className="flex items-center gap-3 border-b-2 border-[var(--soft)] py-3 last:border-0">
              <div className="flex-1">
                <p className="text-[15px] font-extrabold">{label}</p>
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
      </div>
    </div>
  );
}

function Streak() {
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  return (
    <div className="relative mx-auto max-w-[440px]">
      <div className="chunk p-6 text-center">
        <IcFlame className="mx-auto h-24 w-24" />
        <p className="mt-2 text-[44px] font-black leading-none tracking-[-0.03em] text-[#F08A00]">23</p>
        <p className="text-[18px] font-black">day streak</p>
        <div className="mt-5 grid grid-cols-7 gap-2 rounded-[18px] bg-[var(--soft)] p-3">
          {days.map((d, i) => (
            <div key={i} className="flex flex-col items-center gap-1.5">
              <span className="text-[12px] font-extrabold text-[var(--muted)]">{d}</span>
              <span className={`grid h-9 w-9 place-items-center rounded-full ${i < 5 ? 'bg-[#FF9F1C] text-white' : 'bg-[#E5EAEE]'}`}>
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
      <Buddy pose="cheer" className="absolute -bottom-8 -left-10 hidden w-[120px] sm:block" />
    </div>
  );
}

function DoctorView() {
  return (
    <div className="mx-auto max-w-[460px]">
      <div className="chunk overflow-hidden">
        <div className="flex items-center gap-3 border-b-2 border-[var(--hair)] px-5 py-4">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-[var(--grape)] text-[14px] font-black text-white">SI</span>
          <div className="flex-1">
            <p className="text-[16px] font-black">Salma Idrissi, 35</p>
            <p className="text-[13px] font-bold text-[var(--muted)]">Scanned at Clinique Agdal</p>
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

function Cta() {
  return (
    <section className="px-4 pb-10 sm:px-8">
      <div className="relative mx-auto max-w-[1120px] overflow-hidden rounded-[36px] bg-[var(--leaf)] px-6 py-16 text-center text-white sm:py-20" style={{ boxShadow: '0 8px 0 var(--leaf-dark)' }}>
        <svg viewBox="0 0 1200 200" className="pointer-events-none absolute inset-x-0 bottom-6 w-full opacity-[.13]" aria-hidden preserveAspectRatio="none">
          <path d="M0 110h420l30-56 40 120 34-78 34 96 52-180 34 108h556" stroke="#fff" strokeWidth="14" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <Buddy pose="wave" className="relative mx-auto w-[150px]" />
        <h2 className="relative mx-auto mt-4 max-w-[620px] text-[40px] font-black leading-[1.05] tracking-[-0.03em] sm:text-[54px]">Make your health pass today.</h2>
        <p className="relative mx-auto mt-4 max-w-[460px] text-[18px] font-bold text-white/90">It takes two minutes, and your record stays yours.</p>
        <Link href="/register" className="btn3d relative mt-8 inline-flex bg-white px-8 py-4 text-[16px] text-[var(--leaf-dark)]" style={{ ['--edge' as string]: 'rgba(0,0,0,.18)' }}>
          Create my health pass
        </Link>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mx-auto flex max-w-[1120px] flex-col items-center justify-between gap-4 px-5 py-10 text-[14px] font-bold text-[var(--muted)] sm:flex-row sm:px-8">
      <Wordmark arabic />
      <p>Built by Abdellah Raissouni</p>
    </footer>
  );
}

export default function Landing() {
  return (
    <div className="min-h-screen bg-white text-[var(--ink)]">
      <Header />
      <Hero />
      <div id="how" className="border-t-2 border-[var(--hair)]" />
      <Feature
        title="Skip the clipboard."
        body="At the front desk you show your pass. The doctor scans it and sees your allergies, medicines and past visits before you sit down."
        art={<ScanScene />}
        tint="var(--sky)"
      />
      <Feature
        id="privacy"
        flip
        title="You decide who sees what."
        body="Share your full record with your family doctor, only your asthma notes with a specialist, and only prescriptions with your pharmacy. Every scan asks you first."
        art={<Share />}
        tint="var(--leaf-dark)"
      />
      <Feature
        title="Stay on track, day after day."
        body="Nabd reminds you when a dose is due and keeps your streak going, so your doctor sees how the month really went."
        art={<Streak />}
        tint="#F08A00"
      />
      <Feature
        id="doctors"
        flip
        title="Allergies come first."
        body="When a doctor opens your record, your allergies are the first thing on the screen, in red. Nobody has to remember to ask."
        art={<DoctorView />}
        tint="var(--berry-dark)"
      />
      <Cta />
      <Footer />
    </div>
  );
}
