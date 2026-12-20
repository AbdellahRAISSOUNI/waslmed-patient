'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import Buddy from '@/components/fun/Buddy';
import { MorningBadge, ClinicBadge } from '@/components/fun/World';
import Pass from '@/components/fun/Pass';
import { IcCheck, IcLock, IcFlame, IcLung, IcDrop, IcPill, IcDoctor, IcVisits } from '@/components/fun/Icons';
import { patient, nextVisit, peakFlow, personalBest, access } from '@/lib/demo';

type Node = {
  key: string;
  state: 'done' | 'now' | 'later';
  tone: 'leaf' | 'sky' | 'grape' | 'sun';
  icon: 'check' | 'pill' | 'lung' | 'doctor' | 'lock' | 'visit';
  title: string;
  sub: string;
  bubble?: string;
};

const today: Node[] = [
  { key: 'salb', state: 'done', tone: 'sky', icon: 'lung', title: 'Salbutamol', sub: '06:10, one rescue puff' },
  { key: 'levo', state: 'done', tone: 'leaf', icon: 'check', title: 'Levothyroxine', sub: 'Taken at 07:04' },
  { key: 'vitd', state: 'done', tone: 'leaf', icon: 'check', title: 'Vitamin D3', sub: 'Taken at 08:41' },
  { key: 'scan', state: 'done', tone: 'grape', icon: 'doctor', title: 'Pass scanned', sub: 'Dr. Benali, Clinique Agdal, 10:42' },
  { key: 'bude', state: 'now', tone: 'sky', icon: 'pill', title: 'Budesonide inhaler', sub: '2 puffs at 21:00, rinse after' },
  { key: 'flow', state: 'later', tone: 'leaf', icon: 'lock', title: 'Peak flow', sub: 'Tomorrow, after waking up' },
];

const visit: Node[] = [
  { key: 'share', state: 'done', tone: 'grape', icon: 'check', title: 'Asthma notes shared', sub: 'Dr. Tazi can see them until 31 Dec' },
  { key: 'log', state: 'now', tone: 'sun', icon: 'lung', title: 'Bring your peak flow log', sub: '14 mornings recorded', bubble: 'Before Monday' },
  { key: 'visit', state: 'later', tone: 'grape', icon: 'visit', title: 'Asthma follow-up', sub: `${nextVisit.day} ${nextVisit.date} ${nextVisit.month}, ${nextVisit.time}` },
];

const toneVar = {
  leaf: ['var(--leaf)', 'var(--leaf-dark)'],
  sky: ['var(--sky)', 'var(--sky-dark)'],
  grape: ['var(--grape)', 'var(--grape-dark)'],
  sun: ['var(--sun)', 'var(--sun-dark)'],
} as const;

// Horizontal offsets that make the path wind, like a trail.
const wind = [0, -56, -84, -56, 0, 56, 84, 56];

function NodeIcon({ icon, state }: { icon: Node['icon']; state: Node['state'] }) {
  const c = 'h-9 w-9';
  if (state === 'later' && icon === 'lock') return <IcLock className="h-8 w-8 text-[#AFBBC4]" />;
  switch (icon) {
    case 'check': return <span className="text-white"><IcCheck className={c} /></span>;
    case 'pill': return <IcPill className="h-10 w-10" />;
    case 'lung': return <IcLung className={c} />;
    case 'doctor': return <IcDoctor className={c} />;
    case 'visit': return <IcVisits className={c} />;
    default: return null;
  }
}

// Dashed road that links the nodes, drawn through their centres.
function Road({ nodes, xs, scale, className }: { nodes: Node[]; xs: number[]; scale: number; className: string }) {
  const W = 460;
  let y = 36 + 37;
  const pts: [number, number, Node['state']][] = [];
  nodes.forEach((n, i) => {
    if (i > 0) y += 110 + (n.state === 'now' ? 40 : 0);
    pts.push([W / 2 + xs[i] * scale, y, n.state]);
  });
  const segs = pts.slice(1).map((p, i) => {
    const a = pts[i];
    const my = (a[1] + p[1]) / 2;
    return { d: `M${a[0]} ${a[1]} C${a[0]} ${my} ${p[0]} ${my} ${p[0]} ${p[1]}`, done: a[2] === 'done' && p[2] !== 'later' };
  });
  return (
    <svg className={`pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 ${className}`} width={W} height={y + 60} viewBox={`0 0 ${W} ${y + 60}`} aria-hidden>
      {segs.map((sg, i) => (
        <path key={i} d={sg.d} fill="none" strokeWidth="10" strokeLinecap="round" strokeDasharray="1 20" stroke={sg.done ? '#B9E5BE' : '#DCE3E8'} />
      ))}
    </svg>
  );
}

function Trail({ nodes, side = 'right', buddy }: { nodes: Node[]; side?: 'left' | 'right'; buddy?: { at: number; pose: 'idle' | 'wave' | 'hold' | 'cheer' } }) {
  const xs = nodes.map((_, i) => wind[i % wind.length] * (side === 'left' ? -1 : 1));
  return (
    <ol className="relative mx-auto flex w-full max-w-[460px] flex-col items-center gap-9 py-9">
      <Road nodes={nodes} xs={xs} scale={0.4} className="sm:hidden" />
      <Road nodes={nodes} xs={xs} scale={1} className="hidden sm:block" />
      {nodes.map((n, i) => {
        const x = wind[i % wind.length] * (side === 'left' ? -1 : 1);
        const [fill, edge] = n.state === 'later' ? ['#E5EAEE', '#C9D3DB'] : toneVar[n.tone];
        const labelRight = x <= 0;
        const iconOnColor = n.icon === 'pill' || n.icon === 'lung' || n.icon === 'doctor' || n.icon === 'visit';
        return (
          <li key={n.key} className={`relative flex w-full justify-center [transform:translateX(calc(var(--x)*.4))] sm:[transform:translateX(var(--x))] ${n.state === 'now' && i > 0 ? 'mt-10' : ''}`} style={{ ['--x' as string]: `${x}px` }}>
            <div className="relative">
              {n.state === 'now' && (
                <>
                  <span className="absolute -inset-[9px] rounded-full border-[6px] border-[#E5EAEE]" />
                  <span
                    className="absolute -inset-[9px] rounded-full border-[6px]"
                    style={{ borderColor: fill, clipPath: 'polygon(50% 50%, 50% 0, 100% 0, 100% 100%, 0 100%, 0 60%)' }}
                  />
                  <span className="bob absolute -top-[54px] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-[12px] border-2 border-[var(--hair)] bg-white px-3 py-1.5 text-[14px] font-black" style={{ color: edge }}>
                    {n.bubble ?? 'Next up'}
                    <span className="absolute -bottom-[7px] left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-[var(--hair)] bg-white" />
                  </span>
                </>
              )}
              <span
                className="relative grid h-[74px] w-[74px] place-items-center rounded-full"
                style={{ background: iconOnColor && n.state !== 'later' ? '#fff' : fill, boxShadow: `0 7px 0 ${edge}`, border: iconOnColor && n.state !== 'later' ? `4px solid ${fill}` : undefined }}
              >
                <NodeIcon icon={n.icon} state={n.state} />
              </span>
            </div>
            <div
              className={`absolute top-1/2 w-[132px] -translate-y-1/2 sm:w-[240px] ${labelRight ? 'left-[calc(50%+52px)] text-left' : 'right-[calc(50%+52px)] text-right'}`}
            >
              <p className={`text-[15px] font-black leading-tight ${n.state === 'later' ? 'text-[var(--muted)]' : ''}`}>{n.title}</p>
              <p className="mt-0.5 text-[13px] font-bold leading-snug text-[var(--muted)]">{n.sub}</p>
            </div>
            {buddy?.at === i && (
              <Buddy
                pose={buddy.pose}
                look={labelRight ? 1 : -1}
                className={`pointer-events-none absolute top-1/2 hidden w-[104px] -translate-y-1/2 md:block ${labelRight ? 'right-[calc(50%+62px)]' : 'left-[calc(50%+62px)]'}`}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}

function Banner({ tone, kicker, title, action, href, done, total }: { tone: 'leaf' | 'grape'; kicker: string; title: string; action: string; href: string; done: number; total: number }) {
  const [bg, edge] = toneVar[tone];
  return (
    <div className="relative flex items-center justify-between gap-4 overflow-hidden rounded-[22px] px-5 py-5 text-white sm:px-6" style={{ background: bg, boxShadow: `0 6px 0 ${edge}` }}>
      {tone === 'leaf' ? (
        <MorningBadge className="pointer-events-none absolute bottom-0 right-[150px] hidden h-[96px] w-[150px] sm:block" />
      ) : (
        <ClinicBadge className="pointer-events-none absolute bottom-0 right-[130px] hidden h-[104px] w-[190px] sm:block" />
      )}
      <div className={`relative min-w-0 ${tone === 'leaf' ? '' : 'sm:pr-[170px]'}`}>
        <p className="text-[14px] font-extrabold text-white/85">{kicker}</p>
        <p className="text-[21px] font-black leading-tight tracking-[-0.02em] text-balance sm:text-[24px]">{title}</p>
        <div className="mt-3 flex items-center gap-1.5" aria-label={`${done} of ${total} done`}>
          {Array.from({ length: total }).map((_, i) => (
            <span key={i} className={`h-2.5 w-7 rounded-full sm:w-9 ${i < done ? 'bg-white' : 'bg-white/30'}`} />
          ))}
          <span className="ml-1.5 text-[13px] font-black text-white/90">{done}/{total}</span>
        </div>
      </div>
      <Link href={href} className="btn3d relative shrink-0 border-2 border-white/40 px-4 py-2.5 text-[14px] text-white" style={{ background: 'rgba(255,255,255,.14)', ['--edge' as string]: edge }}>
        {action}
      </Link>
    </div>
  );
}

function StatChips() {
  return (
    <div className="grid grid-cols-3 gap-3">
      {[
        { Icon: IcFlame, v: '23', l: 'day streak', c: '#F08A00' },
        { Icon: IcLung, v: '442', l: 'peak flow', c: 'var(--sky-dark)' },
        { Icon: IcDrop, v: patient.blood, l: 'blood type', c: 'var(--berry-dark)' },
      ].map(({ Icon, v, l, c }) => (
        <div key={l} className="chunk px-3 py-3">
          <div className="flex items-center gap-2">
            <Icon className="h-7 w-7 shrink-0" />
            <p className="tnum text-[20px] font-black leading-none" style={{ color: c }}>{v}</p>
          </div>
          <p className="mt-1.5 text-[12.5px] font-bold leading-tight text-[var(--muted)]">{l}</p>
        </div>
      ))}
    </div>
  );
}

function StreakCard() {
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  return (
    <section className="chunk p-5">
      <div className="flex items-center gap-4">
        <IcFlame className="h-14 w-14" />
        <div>
          <p className="text-[22px] font-black leading-tight tracking-[-0.02em]">23 days in a row</p>
          <p className="text-[14px] font-bold text-[var(--muted)]">Every dose taken since 26 November.</p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-7 gap-1.5 rounded-[16px] bg-[var(--soft)] p-3">
        {days.map((d, i) => (
          <div key={i} className="flex flex-col items-center gap-1.5">
            <span className={`text-[12px] font-extrabold ${i === 4 ? 'text-[#F08A00]' : 'text-[var(--muted)]'}`}>{d}</span>
            <span className={`grid h-8 w-8 place-items-center rounded-full ${i < 4 ? 'bg-[#FF9F1C] text-white' : i === 4 ? 'border-[3px] border-[#FF9F1C] bg-white' : 'bg-[#E5EAEE]'}`}>
              {i < 4 && <IcCheck className="h-4 w-4" />}
              {i === 4 && <span className="h-2.5 w-2.5 rounded-full bg-[#FF9F1C]" />}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function QuestsCard() {
  const quests = [
    { t: 'Take every dose for 7 days', v: 4, of: 7, c: '#FF9F1C', Icon: IcPill },
    { t: 'Log peak flow 5 mornings', v: 4, of: 5, c: 'var(--sky)', Icon: IcLung },
    { t: 'Share asthma notes before Monday', v: 1, of: 1, c: 'var(--grape)', Icon: IcDoctor },
  ];
  return (
    <section className="chunk p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-[17px] font-black">This week</h2>
        <span className="text-[13px] font-extrabold text-[var(--muted)]">3 days left</span>
      </div>
      <ul className="mt-3 space-y-4">
        {quests.map(({ t, v, of, c, Icon }) => (
          <li key={t} className="flex items-center gap-3">
            <Icon className="h-10 w-10 shrink-0" />
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-[14.5px] font-extrabold leading-tight">{t}</p>
                <span className="tnum shrink-0 text-[12.5px] font-black text-[var(--muted)]">{v} of {of}</span>
              </div>
              <div className="relative mt-1.5 h-3.5 overflow-hidden rounded-full bg-[#E5EAEE]">
                <span className="absolute inset-y-0 left-0 rounded-full" style={{ width: `${(v / of) * 100}%`, background: c }}>
                  <span className="absolute inset-x-2 top-[3px] h-[3px] rounded-full bg-white/40" />
                </span>
              </div>
            </div>
            {v === of && <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[var(--leaf)] text-white"><IcCheck className="h-4 w-4" /></span>}
          </li>
        ))}
      </ul>
    </section>
  );
}

function PeakFlowCard() {
  const max = 480;
  return (
    <section className="chunk p-5">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-[17px] font-black">Peak flow</h2>
          <p className="text-[13px] font-bold text-[var(--muted)]">Last 14 mornings, best {personalBest}</p>
        </div>
        <p className="tnum text-[26px] font-black leading-none text-[var(--sky-dark)]">442</p>
      </div>
      <div className="relative mt-4 flex h-[96px] items-end gap-[5px]">
        <span className="absolute inset-x-0 border-t-2 border-dashed border-[var(--leaf)]" style={{ bottom: `${(personalBest / max) * 100}%` }} />
        {peakFlow.map((v, i) => (
          <span
            key={i}
            className="flex-1 rounded-t-[6px] rounded-b-[3px]"
            style={{
              height: `${(v / max) * 100}%`,
              background: i === peakFlow.length - 1 ? 'var(--sky)' : v < personalBest * 0.86 ? 'var(--sun)' : '#BFDDFB',
            }}
          />
        ))}
      </div>
      <p className="mt-3 text-[13px] font-bold text-[var(--muted)]">
        Two cold mornings dipped below 86% of your best. Dr. Tazi will see this on Monday.
      </p>
    </section>
  );
}

function AccessCard() {
  const colors = ['var(--leaf)', 'var(--sky)', 'var(--sun)'];
  return (
    <section className="chunk p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-[17px] font-black">Who can see your record</h2>
        <Link href="/dashboard/doctors" className="text-[14px] font-black text-[var(--sky)]">Manage</Link>
      </div>
      <ul className="mt-3 space-y-3">
        {access.map((a, i) => (
          <li key={a.who} className="flex items-center gap-3">
            <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full text-[14px] font-black text-white" style={{ background: colors[i] }}>
              {a.who.replace('Dr. ', '').split(' ').map((w) => w[0]).join('').slice(0, 2)}
              {a.live && <span className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full border-[3px] border-white bg-[var(--leaf)]" />}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[15px] font-extrabold">{a.who}</p>
              <p className="truncate text-[13px] font-bold text-[var(--muted)]">{a.scope}, {a.until.toLowerCase()}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function DashboardHome() {
  const [greet, setGreet] = useState('Hello');
  const [date, setDate] = useState('');
  useEffect(() => {
    const d = new Date();
    const h = d.getHours();
    setGreet(h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening');
    setDate('Friday 18 December');
  }, []);

  return (
    <div className="mx-auto flex max-w-[1120px] gap-10 px-4 py-6 sm:px-8 lg:py-8">
      <div className="min-w-0 flex-1">
        <div className="mb-6 xl:hidden"><StatChips /></div>

        <Banner tone="leaf" kicker={date || 'Today'} title="4 of 5 done today" action="Show my pass" href="/dashboard/qr-code" done={4} total={5} />

        {/* Nabd says hello */}
        <div className="mt-7 flex items-end gap-3">
          <Buddy pose="wave" className="w-[92px] shrink-0 sm:w-[116px]" />
          <div className="relative mb-4 flex-1 rounded-[20px] border-2 border-b-4 border-[var(--hair)] bg-white px-4 py-3.5 sm:px-5">
            <span className="absolute -left-[9px] bottom-6 h-4 w-4 rotate-45 border-b-2 border-l-2 border-[var(--hair)] bg-white" />
            <p className="text-[17px] font-black">{greet}, {patient.first}!</p>
            <p className="mt-0.5 text-[14.5px] font-bold text-[var(--ink-2)]">Dr. Benali opened your record this morning. Your inhaler at 21:00 is the last thing left today.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" className="btn3d btn-sky px-4 py-2 text-[14px]">Remind me at 21:00</button>
              <Link href="/dashboard/medications" className="btn3d btn-white px-4 py-2 text-[14px]">See medicines</Link>
            </div>
          </div>
        </div>

        <Trail nodes={today} buddy={{ at: 3, pose: 'cheer' }} />

        <Banner tone="grape" kicker="Monday 21 December" title="Asthma follow‑up with Dr. Tazi" action="Directions" href="/dashboard/appointments" done={1} total={3} />
        <Trail nodes={visit} side="left" buddy={{ at: 2, pose: 'hold' }} />

        <div className="mt-2 space-y-5 xl:hidden">
          <Pass />
          <QuestsCard />
          <StreakCard />
          <PeakFlowCard />
          <AccessCard />
        </div>
      </div>

      <aside className="hidden w-[350px] shrink-0 space-y-5 xl:block">
        <StatChips />
        <Pass />
        <QuestsCard />
        <StreakCard />
        <PeakFlowCard />
        <AccessCard />
      </aside>
    </div>
  );
}
