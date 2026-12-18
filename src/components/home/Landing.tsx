import Link from 'next/link';
import { Wordmark, Mark } from '@/components/brand/Mark';
import HealthPass from '@/components/brand/HealthPass';

function ScanReceipt() {
  return (
    <div className="w-[300px] rounded-[18px] border border-[var(--hair)] bg-white/95 p-4 shadow-[0_18px_40px_-18px_rgba(14,26,23,.35)] backdrop-blur">
      <div className="flex items-center gap-2 text-[12px] text-[var(--muted)]">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--mint)] ring-2 ring-[#D6F7E8]" />
        Scanned just now, Clinique Agdal
      </div>
      <p className="mt-2 text-[15px] font-semibold tracking-[-0.01em]">Dr. Youssef Benali opened your record</p>
      <p className="mt-1 text-[13px] text-[var(--ink-2)]">He can see your allergies, medicines and asthma history for this visit.</p>
      <div className="mt-3 flex gap-2">
        <span className="rounded-full bg-[var(--paper)] px-2.5 py-1 text-[12px] text-[var(--ink-2)]">Allergies</span>
        <span className="rounded-full bg-[var(--paper)] px-2.5 py-1 text-[12px] text-[var(--ink-2)]">Medicines</span>
        <span className="rounded-full bg-[var(--paper)] px-2.5 py-1 text-[12px] text-[var(--ink-2)]">Asthma</span>
      </div>
    </div>
  );
}

function DoctorView() {
  return (
    <div className="overflow-hidden rounded-[20px] bg-white text-[var(--ink)] shadow-[0_40px_80px_-40px_rgba(0,0,0,.6)]">
      <div className="flex items-center justify-between border-b border-[var(--hair)] px-5 py-3">
        <span className="flex items-center gap-2 text-[13px] font-medium"><Mark size={18} className="text-[var(--wasl)]" />WaslMed for doctors</span>
        <span className="text-[12px] text-[var(--muted)]">Access ends when the visit closes</span>
      </div>
      <div className="grid gap-0 sm:grid-cols-[220px_1fr]">
        <div className="border-b border-[var(--hair)] p-5 sm:border-b-0 sm:border-r">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-[var(--wasl-deep)] text-[15px] font-semibold text-white">SI</span>
          <p className="mt-3 text-[17px] font-semibold tracking-[-0.01em]">Salma Idrissi</p>
          <p className="text-[13px] text-[var(--muted)]">34 years, Rabat</p>
          <dl className="mt-4 space-y-2 text-[13px]">
            <div className="flex justify-between"><dt className="text-[var(--muted)]">Blood</dt><dd className="font-medium">O+</dd></div>
            <div className="flex justify-between"><dt className="text-[var(--muted)]">Height</dt><dd className="tnum">168 cm</dd></div>
            <div className="flex justify-between"><dt className="text-[var(--muted)]">Weight</dt><dd className="tnum">61 kg</dd></div>
          </dl>
        </div>
        <div className="space-y-4 p-5">
          <div className="rounded-[12px] bg-[var(--clay-soft)] px-4 py-3">
            <p className="text-[13px] font-semibold text-[#A3332A]">Severe allergy: penicillin</p>
            <p className="text-[13px] text-[#7A2B24]">Hives and swelling, last reaction 2019</p>
          </div>
          <div>
            <p className="text-[12px] font-medium text-[var(--muted)]">Taking now</p>
            <ul className="mt-1.5 divide-y divide-[var(--hair)] text-[14px]">
              <li className="flex justify-between py-2"><span>Levothyroxine</span><span className="tnum text-[var(--muted)]">50 µg, mornings</span></li>
              <li className="flex justify-between py-2"><span>Budesonide inhaler</span><span className="text-[var(--muted)]">2 puffs, evenings</span></li>
              <li className="flex justify-between py-2"><span>Salbutamol inhaler</span><span className="text-[var(--muted)]">As needed</span></li>
            </ul>
          </div>
          <div>
            <p className="text-[12px] font-medium text-[var(--muted)]">Conditions</p>
            <p className="mt-1 text-[14px]">Asthma, mild, since 2009. Hypothyroidism, treated.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const steps = [
  { title: 'Fill it in once', body: 'Add your allergies, medicines, conditions and past visits. Upload a scan of any paper result.' },
  { title: 'Show your pass', body: 'At the clinic, open your pass. The doctor scans it with any phone, no app needed on their side.' },
  { title: 'Choose who sees what', body: 'A pharmacist sees prescriptions only. A specialist sees what you allow, for as long as you allow.' },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-[var(--paper)] text-[var(--ink)]">
      <header className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between px-6">
        <Wordmark />
        <nav className="hidden items-center gap-8 text-[14px] text-[var(--ink-2)] md:flex">
          <a href="#how" className="hover:text-[var(--ink)]">How it works</a>
          <a href="#doctors" className="hover:text-[var(--ink)]">For doctors</a>
          <Link href="/login" className="hover:text-[var(--ink)]">Sign in</Link>
        </nav>
        <Link href="/register" className="inline-flex h-10 items-center rounded-full bg-[var(--ink)] px-5 text-[14px] font-medium text-white hover:bg-[var(--wasl-deep)]">Create your pass</Link>
      </header>

      <section className="mx-auto grid max-w-[1200px] items-center gap-14 px-6 pb-20 pt-10 lg:grid-cols-[1.05fr_1fr] lg:pb-28 lg:pt-16">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-[var(--hair)] bg-white px-3 py-1.5 text-[13px] text-[var(--ink-2)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--wasl)]" />
            1st Regional Prize, INNOVA HUB 2025
          </p>
          <h1 className="mt-6 max-w-[12ch] text-[48px] font-semibold leading-[1.02] tracking-[-0.045em] sm:text-[64px] lg:text-[76px]">
            Your medical record, shown in one scan.
          </h1>
          <p className="mt-6 max-w-[44ch] text-[18px] leading-[1.55] text-[var(--ink-2)]">
            WaslMed keeps your allergies, medicines and history in one place that you own. At the clinic you show your pass, and the doctor sees only what you chose to share.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/register" className="inline-flex h-12 items-center rounded-full bg-[var(--wasl)] px-6 text-[15px] font-medium text-white hover:bg-[var(--wasl-deep)]">Create your pass</Link>
            <a href="#doctors" className="inline-flex h-12 items-center rounded-full border border-[var(--hair)] bg-white px-6 text-[15px] font-medium hover:border-[var(--ink-2)]">I&apos;m a doctor</a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[460px] lg:mx-0 lg:justify-self-end">
          <div className="absolute -inset-x-10 -inset-y-8 -z-0 rounded-[40px] bg-[#E2EFEA]" aria-hidden="true" />
          <div className="relative rotate-[-4deg] px-6 pt-4 sm:px-10">
            <HealthPass />
          </div>
          <div className="relative -mt-12 flex justify-end pr-0 sm:-mr-6">
            <ScanReceipt />
          </div>
        </div>
      </section>

      <section id="how" className="border-t border-[var(--hair)] bg-white">
        <div className="mx-auto max-w-[1200px] px-6 py-20">
          <h2 className="max-w-[20ch] text-[34px] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[42px]">No more retelling your history at every appointment.</h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="border-t-2 border-[var(--ink)] pt-5">
                <span className="tnum text-[14px] font-medium text-[var(--wasl)]">Step {i + 1}</span>
                <h3 className="mt-2 text-[20px] font-semibold tracking-[-0.02em]">{s.title}</h3>
                <p className="mt-2 max-w-[34ch] text-[15px] leading-[1.6] text-[var(--ink-2)]">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="doctors" className="grain bg-[var(--wasl-night)] text-white">
        <div className="relative z-[2] mx-auto grid max-w-[1200px] items-center gap-12 px-6 py-24 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <h2 className="text-[34px] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[42px]">What the doctor sees, before the patient sits down.</h2>
            <p className="mt-5 max-w-[42ch] text-[16px] leading-[1.6] text-white/70">The allergy comes first, then what the patient takes now, then the history. Doctors also get their own platform and a chat with the patient, on the same record.</p>
            <Link href="/login" className="mt-8 inline-flex h-12 items-center rounded-full bg-white px-6 text-[15px] font-medium text-[var(--wasl-night)] hover:bg-[#E2EFEA]">Open the doctor platform</Link>
          </div>
          <DoctorView />
        </div>
      </section>

      <footer className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 py-10 text-[13px] text-[var(--muted)]">
        <Wordmark />
        <p>Made in Morocco. Your record stays yours.</p>
      </footer>
    </div>
  );
}
