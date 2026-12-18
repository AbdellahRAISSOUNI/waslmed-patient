'use client';

import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { signOut } from 'next-auth/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Wordmark, MarkTile } from '@/components/brand/Mark';
import { IcToday, IcPass, IcPill, IcVisits, IcRecord, IcDoctor, IcChat, IcFlame, IcBell } from '@/components/fun/Icons';
import { patient } from '@/lib/demo';

interface DashboardLayoutProps {
  children: React.ReactNode;
  title?: string;
}

type Item = { name: string; href: string; Icon: (p: { className?: string }) => React.ReactElement; badge?: string };

const main: Item[] = [
  { name: 'Today', href: '/dashboard', Icon: IcToday },
  { name: 'Health pass', href: '/dashboard/qr-code', Icon: IcPass },
  { name: 'Medicines', href: '/dashboard/medications', Icon: IcPill },
  { name: 'Visits', href: '/dashboard/appointments', Icon: IcVisits, badge: '1' },
  { name: 'My record', href: '/dashboard/medical-record', Icon: IcRecord },
  { name: 'Doctors', href: '/dashboard/doctors', Icon: IcDoctor },
  { name: 'Messages', href: '/dashboard/messaging', Icon: IcChat, badge: '2' },
];

const more = [
  { name: 'Lab results', href: '/dashboard/lab-results' },
  { name: 'Documents', href: '/dashboard/documents' },
  { name: 'Downloads', href: '/dashboard/downloads' },
  { name: 'Health assistant', href: '/dashboard/ai' },
  { name: 'Learn', href: '/dashboard/health-education' },
  { name: 'Settings', href: '/dashboard/settings' },
];

const tabs = [main[0], main[2], main[1], main[3], main[6]];

function isOn(pathname: string, href: string) {
  return href === '/dashboard' ? pathname === '/dashboard' : pathname.startsWith(href);
}

export default function DashboardLayout({ children, title = 'Today' }: DashboardLayoutProps) {
  const pathname = usePathname() || '/dashboard';
  const [open, setOpen] = useState(false);

  return (
    <ProtectedRoute>
      <div className="flex min-h-screen bg-white text-[var(--ink)]">
        {/* Side navigation */}
        <aside className="sticky top-0 hidden h-screen w-[248px] shrink-0 flex-col border-r-2 border-[var(--hair)] px-4 py-6 lg:flex">
          <Link href="/dashboard" className="mb-7 px-3" aria-label="WaslMed home">
            <Wordmark />
          </Link>
          <nav className="flex flex-1 flex-col gap-1 overflow-y-auto" aria-label="Main">
            {main.map(({ name, href, Icon, badge }) => {
              const on = isOn(pathname, href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={on ? 'page' : undefined}
                  className={`flex items-center gap-4 rounded-[14px] border-2 px-3 py-2.5 text-[15px] font-extrabold transition-colors ${
                    on
                      ? 'border-[#9CCBF7] bg-[var(--sky-soft)] text-[var(--sky-dark)]'
                      : 'border-transparent text-[var(--ink-2)] hover:bg-[var(--soft)]'
                  }`}
                >
                  <Icon className="h-8 w-8 shrink-0" />
                  <span className="flex-1">{name}</span>
                  {badge && (
                    <span className="grid h-6 min-w-6 place-items-center rounded-full bg-[var(--berry)] px-1.5 text-[12px] font-black text-white">{badge}</span>
                  )}
                </Link>
              );
            })}

            <button
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              className="mt-1 flex items-center gap-4 rounded-[14px] border-2 border-transparent px-3 py-2.5 text-left text-[15px] font-extrabold text-[var(--ink-2)] hover:bg-[var(--soft)]"
            >
              <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-[var(--hair)] text-[var(--muted)]">
                <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden><circle cx="4" cy="10" r="2" fill="currentColor" /><circle cx="10" cy="10" r="2" fill="currentColor" /><circle cx="16" cy="10" r="2" fill="currentColor" /></svg>
              </span>
              More
            </button>
            {open && (
              <div className="ml-[60px] flex flex-col gap-0.5 pb-2">
                {more.map((m) => (
                  <Link key={m.href} href={m.href} className="rounded-lg px-2 py-1.5 text-[14px] font-bold text-[var(--muted)] hover:bg-[var(--soft)] hover:text-[var(--ink)]">
                    {m.name}
                  </Link>
                ))}
              </div>
            )}
          </nav>

          <div className="mt-4 flex items-center gap-3 rounded-[16px] border-2 border-[var(--hair)] p-2.5">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--grape)] text-[14px] font-black text-white">{patient.initials}</span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[14px] font-extrabold">{patient.name}</p>
              <button onClick={() => signOut({ callbackUrl: '/' })} className="text-[12.5px] font-bold text-[var(--muted)] hover:text-[var(--ink)]">
                Sign out
              </button>
            </div>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          {/* Phone header */}
          <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b-2 border-[var(--hair)] bg-white/95 px-4 backdrop-blur lg:hidden">
            <MarkTile className="h-9 w-9" />
            <h1 className="sr-only">{title}</h1>
            <span className="ml-auto inline-flex items-center gap-1 rounded-full px-2 py-1 text-[16px] font-black text-[#F08A00]">
              <IcFlame className="h-6 w-6" /> 23
            </span>
            <button className="relative grid h-10 w-10 place-items-center rounded-full" aria-label="Notifications, 2 new">
              <IcBell className="h-7 w-7" />
              <span className="absolute right-1.5 top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[var(--berry)]" />
            </button>
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--grape)] text-[13px] font-black text-white">{patient.initials}</span>
          </header>

          <main className="flex-1 overflow-x-hidden pb-28 lg:pb-0">{children}</main>
        </div>

        {/* Phone tab bar */}
        <nav className="fixed inset-x-0 bottom-0 z-30 flex border-t-2 border-[var(--hair)] bg-white px-2 pb-[max(env(safe-area-inset-bottom),8px)] pt-2 lg:hidden" aria-label="Tabs">
          {tabs.map(({ name, href, Icon }) => {
            const on = isOn(pathname, href);
            return (
              <Link key={href} href={href} aria-current={on ? 'page' : undefined} className="flex flex-1 justify-center">
                <span className={`grid h-12 w-14 place-items-center rounded-[14px] border-2 ${on ? 'border-[#9CCBF7] bg-[var(--sky-soft)]' : 'border-transparent'}`}>
                  <Icon className="h-8 w-8" />
                  <span className="sr-only">{name}</span>
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
    </ProtectedRoute>
  );
}
