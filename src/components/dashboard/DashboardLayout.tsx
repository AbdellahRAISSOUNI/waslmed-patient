'use client';

import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { signOut } from 'next-auth/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Squares2X2Icon, CalendarDaysIcon, ClockIcon, DocumentTextIcon, BeakerIcon, FolderIcon,
  QrCodeIcon, ChatBubbleLeftRightIcon, SparklesIcon, BookOpenIcon, UserGroupIcon,
  Cog6ToothIcon, ArrowDownTrayIcon, MagnifyingGlassIcon, BellIcon, ArrowRightStartOnRectangleIcon,
} from '@heroicons/react/24/outline';
import { Wordmark } from '@/components/brand/Mark';
import Zellige from '@/components/brand/Zellige';
import { patient } from '@/lib/demo';

interface DashboardLayoutProps {
  children: React.ReactNode;
  title?: string;
}

type Item = { name: string; href: string; Icon: typeof Squares2X2Icon; badge?: string };

const groups: { label: string; items: Item[] }[] = [
  { label: 'Today', items: [
    { name: 'Overview', href: '/dashboard', Icon: Squares2X2Icon },
    { name: 'Appointments', href: '/dashboard/appointments', Icon: CalendarDaysIcon, badge: '1' },
    { name: 'Medicines', href: '/dashboard/medications', Icon: ClockIcon },
  ]},
  { label: 'Your record', items: [
    { name: 'Medical record', href: '/dashboard/medical-record', Icon: DocumentTextIcon },
    { name: 'Lab results', href: '/dashboard/lab-results', Icon: BeakerIcon },
    { name: 'Documents', href: '/dashboard/documents', Icon: FolderIcon },
    { name: 'Health pass', href: '/dashboard/qr-code', Icon: QrCodeIcon },
    { name: 'Downloads', href: '/dashboard/downloads', Icon: ArrowDownTrayIcon },
  ]},
  { label: 'Care', items: [
    { name: 'Messages', href: '/dashboard/messaging', Icon: ChatBubbleLeftRightIcon, badge: '2' },
    { name: 'Doctors', href: '/dashboard/doctors', Icon: UserGroupIcon },
    { name: 'Assistant', href: '/dashboard/ai', Icon: SparklesIcon },
    { name: 'Learn', href: '/dashboard/health-education', Icon: BookOpenIcon },
  ]},
];

const tabs: Item[] = [
  { name: 'Today', href: '/dashboard', Icon: Squares2X2Icon },
  { name: 'Record', href: '/dashboard/medical-record', Icon: DocumentTextIcon },
  { name: 'Pass', href: '/dashboard/qr-code', Icon: QrCodeIcon },
  { name: 'Messages', href: '/dashboard/messaging', Icon: ChatBubbleLeftRightIcon },
  { name: 'Doctors', href: '/dashboard/doctors', Icon: UserGroupIcon },
];

function isOn(pathname: string, href: string) {
  return href === '/dashboard' ? pathname === '/dashboard' : pathname.startsWith(href);
}

export default function DashboardLayout({ children, title = 'Overview' }: DashboardLayoutProps) {
  const pathname = usePathname() || '/dashboard';

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[var(--paper)] text-[var(--ink)] lg:flex">
        {/* Sidebar, desktop */}
        <div className="hidden w-[256px] shrink-0 bg-[var(--pine)] text-white lg:block">
        <aside className="sticky top-0 flex h-screen flex-col overflow-hidden">
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[260px] text-[var(--mint)]" style={{ maskImage: 'linear-gradient(0deg,#000,transparent)', WebkitMaskImage: 'linear-gradient(0deg,#000,transparent)' }}><Zellige size={40} opacity={0.14} /></div>
          <div className="px-5 pb-4 pt-6">
            <Link href="/dashboard" aria-label="WaslMed home"><Wordmark tone="light" /></Link>
          </div>

          <nav className="relative flex-1 overflow-y-auto px-3 pb-4">
            {groups.map((g) => (
              <div key={g.label} className="mt-5 first:mt-2">
                <p className="px-3 pb-1.5 text-[12px] font-medium text-white/40">{g.label}</p>
                <ul className="space-y-0.5">
                  {g.items.map(({ name, href, Icon, badge }) => {
                    const on = isOn(pathname, href);
                    return (
                      <li key={href}>
                        <Link
                          href={href}
                          aria-current={on ? 'page' : undefined}
                          className={`group flex h-9 items-center gap-3 rounded-[10px] px-3 text-[14px] transition-colors ${
                            on ? 'bg-white/[.09] font-medium text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,.08)]' : 'text-white/70 hover:bg-white/[.05] hover:text-white'
                          }`}
                        >
                          <Icon className={`h-[18px] w-[18px] ${on ? 'text-[var(--mint)]' : 'text-white/45 group-hover:text-white/80'}`} />
                          <span className="flex-1">{name}</span>
                          {badge && <span className="tnum rounded-full bg-[var(--mint)] px-1.5 text-[11px] font-bold leading-[18px] text-[var(--pine)]">{badge}</span>}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>

          <div className="relative border-t border-white/10 p-3">
            <Link href="/dashboard/settings" className="flex h-9 items-center gap-3 rounded-[10px] px-3 text-[14px] text-white/70 hover:bg-white/[.05] hover:text-white">
              <Cog6ToothIcon className="h-[18px] w-[18px] text-white/45" /> Settings
            </Link>
            <div className="mt-2 flex items-center gap-3 rounded-[14px] bg-white/[.06] px-2 py-2 ring-1 ring-white/10">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--mint)] text-[13px] font-bold text-[var(--pine)]">{patient.initials}</span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[14px] font-medium">{patient.name}</p>
                <p className="tnum truncate text-[12px] text-white/50">{patient.record}</p>
              </div>
              <button onClick={() => signOut({ callbackUrl: '/' })} className="rounded-lg p-1.5 text-white/50 hover:bg-white/10 hover:text-white" aria-label="Sign out">
                <ArrowRightStartOnRectangleIcon className="h-[18px] w-[18px]" />
              </button>
            </div>
          </div>
        </aside>
        </div>

        {/* Main */}
        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-20 border-b border-[var(--hair)] bg-[var(--paper)]/85 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-[1240px] items-center gap-4 px-5 lg:px-10">
              <Link href="/dashboard" className="lg:hidden" aria-label="WaslMed home"><Wordmark arabic={false} /></Link>
              <h1 className="sr-only">{title}</h1>
              <div className="flex flex-1 items-center justify-end gap-2">
                <label className="mr-auto hidden h-10 w-[360px] items-center gap-2 rounded-[10px] border border-[var(--hair)] bg-white px-3 text-[14px] text-[var(--muted)] md:flex">
                  <MagnifyingGlassIcon className="h-4 w-4" />
                  <input className="w-full bg-transparent outline-none placeholder:text-[var(--muted)]" placeholder="Search your record" />
                </label>
                <button className="relative grid h-9 w-9 place-items-center rounded-[10px] border border-[var(--hair)] bg-white text-[var(--ink-2)]" aria-label="Notifications, 1 new">
                  <BellIcon className="h-[18px] w-[18px]" />
                  <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[var(--clay)]" />
                </button>
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--pine)] text-[12px] font-bold text-[var(--mint)] lg:hidden">{patient.initials}</span>
              </div>
            </div>
          </header>

          <main className="mx-auto max-w-[1240px] px-5 pb-28 pt-6 lg:px-10 lg:pb-12 lg:pt-8">{children}</main>
        </div>

        {/* Tab bar, phone */}
        <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--hair)] bg-white/92 pb-[max(env(safe-area-inset-bottom),8px)] pt-2 backdrop-blur-md lg:hidden" aria-label="Main">
          <ul className="mx-auto grid max-w-md grid-cols-5">
            {tabs.map(({ name, href, Icon }) => {
              const on = isOn(pathname, href);
              return (
                <li key={href}>
                  <Link href={href} aria-current={on ? 'page' : undefined} className={`flex flex-col items-center gap-1 text-[11px] ${on ? 'font-semibold text-[var(--jade)]' : 'text-[var(--muted)]'}`}>
                    <Icon className="h-[22px] w-[22px]" />
                    {name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </ProtectedRoute>
  );
}
