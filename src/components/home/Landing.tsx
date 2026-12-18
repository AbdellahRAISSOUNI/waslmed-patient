import Link from 'next/link';
import { Wordmark, Mark } from '@/components/brand/Mark';
import Zellige from '@/components/brand/Zellige';
import HealthPass from '@/components/brand/HealthPass';

function Phone({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative rounded-[46px] bg-[#0B0F0E] p-[10px] shadow-[0_50px_100px_-40px_rgba(0,0,0,.75),inset_0_0_0_1.5px_rgba(255,255,255,.08)] ${className}`}>
      <div className="relative overflow-hidden rounded-[37px] bg-[var(--paper)]">
        <div className="absolute left-1/2 top-2.5 z-10 h-[26px] w-[92px] -translate-x-1/2 rounded-full bg-black" />
        {children}
      </div>
    </div>
  );
}

function PhonePass() {
  return (
    <div className="px-4 pb-6 pt-12">
      <div className="flex items-center justify-between px-1 text-[12px] text-[var(--muted)]">
        <span>Show this at the clinic</span>
        <span className="font-medium text-[var(--ink)]">Done</span>
      </div>
      <HealthPass compact className="mt-3" />
      <div className="mt-3 rounded-[18px] bg-white p-3.5 ring-1 ring-[var(--hair)]">
        <p className="text-[12px] font-semibold">This scan will share</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {['Allergies', 'Medicines', 'Asthma'].map((t) => <span key={t} className="rounded-full bg-[#E4EEE9] px-2.5 py-1 text-[11.5px] font-medium text-[var(--pine)]">{t}</span>)}
          <span className="rounded-full border border-dashed border-[var(--hair)] px-2.5 py-1 text-[11.5px] text-[var(--muted)]">Mental health, hidden</span>
        </div>
      </div>
    </div>
  );
}

function ScanToast() {
  return (
    <div className="w-[286px] rounded-[22px] bg-white/95 p-4 text-[var(--ink)] shadow-[0_30px_60px_-24px_rgba(0,0,0,.6)] ring-1 ring-black/5 backdrop-blur">
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--saffron)] text-[13px] font-bold text-[var(--pine)]">YB</span>
        <div className="min-w-0">
          <p className="text-[14px] font-semibold leading-tight">Dr. Youssef Benali</p>
          <p className="text-[12px] text-[var(--muted)]">Clinique Agdal, scanned at 10:42</p>
        </div>
      </div>
      <div className="mt-3 flex gap-2">
        <span className="flex-1 rounded-full bg-[var(--pine)] py-2 text-center text-[13px] font-semibold text-white">Allow this visit</span>
        <span className="rounded-full bg-[var(--paper)] px-4 py-2 text-[13px] font-medium">Not now</span>
      </div>
    </div>
  );
}

function DoctorView() {
  return (
    <div className="overflow-hidden rounded-[24px] bg-white text-[var(--ink)] shadow-[0_40px_80px_-40px_rgba(10,51,40,.45)] ring-1 ring-[var(--hair)]">
      <div className="flex items-center justify-between border-b border-[var(--hair)] bg-[#F7F9F6] px-5 py-3">
        <span className="flex items-center gap-2 text-[13px] font-semibold"><Mark size={18} className="text-[var(--jade)]" />WaslMed for doctors</span>
        <span className="text-[12px] text-[var(--muted)]">Access ends when the visit closes</span>
      </div>
      <div className="grid sm:grid-cols-[210px_1fr]">
        <div className="border-b border-[var(--hair)] p-5 sm:border-b-0 sm:border-r">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-[var(--pine)] text-[15px] font-bold text-[var(--mint)]">SI</span>
          <p className="font-display mt-3 text-[20px] font-bold tracking-[-0.03em]">Salma Idrissi</p>
          <p className="text-[13px] text-[var(--muted)]">34 years, Rabat</p>
          <dl className="mt-4 space-y-2 text-[13px]">
            <div className="flex justify-between"><dt className="text-[var(--muted)]">Blood</dt><dd className="font-semibold">O+</dd></div>
            <div className="flex justify-between"><dt className="text-[var(--muted)]">Height</dt><dd className="tnum">168 cm</dd></div>
            <div className="flex justify-between"><dt className="text-[var(--muted)]">Weight</dt><dd className="tnum">61 kg</dd></div>
          </dl>
        </div>
        <div className="space-y-4 p-5">
          <div className="flex items-start gap-3 rounded-[14px] bg-[var(--clay)] px-4 py-3 text-white">
            <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" className="mt-0.5 shrink-0" aria-hidden="true"><path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495ZM10 6a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0v-3.5A.75.75 0 0 1 10 6Zm0 9a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" clipRule="evenodd" /></svg>
            <div>
              <p className="text-[14px] font-semibold">Severe allergy: penicillin</p>
              <p className="text-[13px] text-white/80">Hives and swelling, last reaction 2019</p>
            </div>
          </div>
          <div>
            <p className="text-[12px] font-semibold text-[var(--muted)]">Taking now</p>
            <ul className="mt-1.5 divide-y divide-[var(--hair)] text-[14px]">
              <li className="flex justify-between py-2"><span>Levothyroxine</span><span className="tnum text-[var(--muted)]">50 µg, mornings</span></li>
              <li className="flex justify-between py-2"><span>Budesonide inhaler</span><span className="text-[var(--muted)]">2 puffs, evenings</span></li>
              <li className="flex justify-between py-2"><span>Salbutamol inhaler</span><span className="text-[var(--muted)]">As needed</span></li>
            </ul>
          </div>
          <div>
            <p className="text-[12px] font-semibold text-[var(--muted)]">Conditions</p>
            <p className="mt-1 text-[14px]">Asthma, mild, since 2009. Hypothyroidism, treated.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ShareControls() {
  const rows = [
    { name: 'Allergies', note: 'Always shown, for your safety', on: true, locked: true },
    { name: 'Medicines', note: 'What you take now and why', on: true },
    { name: 'Asthma', note: 'Visits, inhalers, peak flow', on: true },
    { name: 'Lab results', note: '12 results since 2021', on: false },
    { name: 'Mental health', note: 'Only you can see this', on: false },
  ];
  return (
    <div className="rounded-[28px] bg-white p-2 shadow-[0_30px_60px_-36px_rgba(10,51,40,.4)] ring-1 ring-[var(--hair)]">
      <div className="flex items-center gap-3 rounded-[22px] bg-[#F7F9F6] p-4">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-[var(--saffron)] text-[14px] font-bold text-[var(--pine)]">NT</span>
        <div className="min-w-0 flex-1">
          <p className="text-[15px] font-semibold">Dr. Nadia Tazi</p>
          <p className="text-[12.5px] text-[var(--muted)]">Pulmonologist, CHU Ibn Sina</p>
        </div>
        <span className="rounded-full bg-white px-3 py-1.5 text-[12.5px] font-medium ring-1 ring-[var(--hair)]">Until 31 Dec</span>
      </div>
      <ul className="px-2 py-1">
        {rows.map((r) => (
          <li key={r.name} className="flex items-center gap-3 border-b border-[var(--hair)] px-2 py-3.5 last:border-0">
            <div className="min-w-0 flex-1">
              <p className="text-[14.5px] font-semibold">{r.name}</p>
              <p className="text-[12.5px] text-[var(--muted)]">{r.note}</p>
            </div>
            <span className={`relative h-[28px] w-[48px] shrink-0 rounded-full transition-colors ${r.on ? 'bg-[var(--jade)]' : 'bg-[#D9DFDB]'} ${r.locked ? 'opacity-70' : ''}`} aria-hidden="true">
              <span className={`absolute top-[3px] h-[22px] w-[22px] rounded-full bg-white shadow ${r.on ? 'left-[23px]' : 'left-[3px]'}`} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const steps = [
  { title: 'Open your pass', body: 'Your allergies, medicines and history, filled in once and kept by you.' },
  { title: 'The doctor scans it', body: 'Any phone camera works. Nothing to install on the clinic side.' },
  { title: 'You allow the visit', body: 'You see who is asking and approve it. Access ends when the visit does.' },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-[var(--paper)] text-[var(--ink)]">
      {/* Hero */}
      <section className="grain relative overflow-hidden bg-[var(--pine)] text-white">
        <div className="pointer-events-none absolute inset-0 text-[var(--mint)]" style={{ maskImage: 'radial-gradient(70% 80% at 80% 40%, #000 0%, transparent 70%)', WebkitMaskImage: 'radial-gradient(70% 80% at 80% 40%, #000 0%, transparent 70%)' }}>
          <Zellige size={64} opacity={0.16} />
        </div>
        <div className="pointer-events-none absolute -left-40 top-1/3 h-[520px] w-[520px] rounded-full bg-[#12805F] opacity-40 blur-[120px]" />

        <header className="relative z-[2] mx-auto flex h-[76px] max-w-[1240px] items-center justify-between px-6">
          <Wordmark tone="light" />
          <nav className="hidden items-center gap-8 text-[14px] text-white/70 md:flex">
            <a href="#how" className="hover:text-white">How it works</a>
            <a href="#privacy" className="hover:text-white">Privacy</a>
            <a href="#doctors" className="hover:text-white">For doctors</a>
            <Link href="/login" className="hover:text-white">Sign in</Link>
          </nav>
          <Link href="/register" className="inline-flex h-10 items-center rounded-full bg-white px-5 text-[14px] font-semibold text-[var(--pine)] hover:bg-[var(--mint)]">Create your pass</Link>
        </header>

        <div className="relative z-[2] mx-auto grid max-w-[1240px] items-center gap-12 px-6 pb-0 pt-12 lg:grid-cols-[1.1fr_.9fr] lg:pt-20">
          <div className="pb-16 lg:pb-28">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/[.08] py-1.5 pl-2 pr-3.5 text-[13px] text-white/80 ring-1 ring-white/15">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-[var(--saffron)] text-[var(--pine)]"><svg width="11" height="11" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z"/></svg></span>
              1st Regional Prize, INNOVA HUB 2025
            </p>
            <h1 className="font-display mt-7 max-w-[11ch] text-[56px] font-extrabold leading-[0.92] tracking-[-0.055em] sm:text-[80px] lg:text-[100px]">
              Your health, in one scan.
            </h1>
            <p className="mt-7 max-w-[44ch] text-[18px] leading-[1.55] text-white/75">
              WaslMed keeps your allergies, medicines and history in one record that you own. At the clinic you show your pass, and the doctor sees only what you allow.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/register" className="inline-flex h-[52px] items-center rounded-full bg-[var(--mint)] px-7 text-[16px] font-semibold text-[var(--pine)] shadow-[0_12px_30px_-12px_rgba(111,242,184,.7)] hover:bg-white">Create your pass</Link>
              <a href="#doctors" className="inline-flex h-[52px] items-center rounded-full px-6 text-[16px] font-medium text-white ring-1 ring-white/25 hover:bg-white/10">I&apos;m a doctor</a>
            </div>
          </div>

          <div className="relative mx-auto h-[560px] w-full max-w-[440px] self-end lg:h-[620px]">
            <Phone className="absolute bottom-[-90px] left-1/2 w-[350px] -translate-x-1/2 lg:left-[44%]"><PhonePass /></Phone>
            <div className="absolute right-[-20px] top-[300px] hidden sm:block lg:right-[-90px]"><ScanToast /></div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="relative bg-white">
        <div className="mx-auto max-w-[1240px] px-6 py-24">
          <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
            <h2 className="font-display max-w-[13ch] text-[44px] font-bold leading-[0.98] tracking-[-0.045em] sm:text-[60px]">Three seconds at the front desk.</h2>
            <p className="max-w-[48ch] text-[17px] leading-[1.6] text-[var(--ink-2)] lg:justify-self-end">No more retelling your history, carrying old papers, or guessing the name of a medicine. The doctor reads what matters before you sit down.</p>
          </div>
          <ol className="mt-16 grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="relative overflow-hidden rounded-[28px] bg-[var(--paper)] p-7">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[var(--pine)] font-display text-[18px] font-bold text-[var(--mint)]">{i + 1}</span>
                <h3 className="font-display mt-8 text-[24px] font-bold tracking-[-0.035em]">{s.title}</h3>
                <p className="mt-2 max-w-[32ch] text-[15px] leading-[1.6] text-[var(--ink-2)]">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Privacy */}
      <section id="privacy" className="mx-auto grid max-w-[1240px] items-center gap-14 px-6 py-24 lg:grid-cols-2">
        <div>
          <h2 className="font-display max-w-[12ch] text-[44px] font-bold leading-[0.98] tracking-[-0.045em] sm:text-[60px]">You choose who sees what.</h2>
          <p className="mt-6 max-w-[44ch] text-[17px] leading-[1.6] text-[var(--ink-2)]">A pharmacist sees prescriptions only. A specialist sees what you switch on, until the date you set. Your allergies always show, so no one can miss them.</p>
        </div>
        <ShareControls />
      </section>

      {/* Doctors */}
      <section id="doctors" className="relative overflow-hidden bg-white">
        <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-6 py-24 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <h2 className="font-display max-w-[12ch] text-[44px] font-bold leading-[0.98] tracking-[-0.045em] sm:text-[56px]">What the doctor sees first.</h2>
            <p className="mt-6 max-w-[42ch] text-[17px] leading-[1.6] text-[var(--ink-2)]">The allergy comes first, then what the patient takes now, then the history. Doctors have their own platform and a chat with the patient, on the same record.</p>
            <Link href="/login" className="mt-8 inline-flex h-12 items-center rounded-full bg-[var(--pine)] px-6 text-[15px] font-semibold text-white hover:bg-[var(--pine-2)]">Open the doctor platform</Link>
          </div>
          <DoctorView />
        </div>
      </section>

      <footer className="grain relative overflow-hidden bg-[var(--pine)] text-white">
        <div className="pointer-events-none absolute inset-0 text-[var(--mint)]" style={{ maskImage: 'linear-gradient(0deg,#000,transparent)', WebkitMaskImage: 'linear-gradient(0deg,#000,transparent)' }}><Zellige size={64} opacity={0.12} /></div>
        <div className="relative z-[2] mx-auto max-w-[1240px] px-6 pb-10 pt-20">
          <p className="font-display max-w-[14ch] text-[40px] font-bold leading-[1] tracking-[-0.045em] sm:text-[56px]">Your record stays yours.</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/register" className="inline-flex h-12 items-center rounded-full bg-[var(--mint)] px-6 text-[15px] font-semibold text-[var(--pine)] hover:bg-white">Create your pass</Link>
          </div>
          <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-[13px] text-white/50">
            <Wordmark tone="light" />
            <p>Made in Morocco</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
