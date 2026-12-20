'use client';

import { useEffect, useRef, useState } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Avatar, Empty } from '@/components/app/Kit';
import { ChatArt } from '@/components/app/Art';
import { demoChats } from '@/lib/demo';

type Msg = { from: 'me' | 'doctor'; text: string; at: string };
type Chat = { id: string; doctor: string; role: string; color: string; unread: number; last: string; messages: Msg[]; recipientId?: string; recipientType?: string };
const palette = ['var(--sky)', 'var(--leaf)', 'var(--sun)', 'var(--grape)'];
const time = (t: string) => new Date(t).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

export default function MessagesPage() {
  const [chats, setChats] = useState<Chat[]>(demoChats as Chat[]);
  const [live, setLive] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(min-width: 768px)').matches) setActive('c1');
    fetch('/api/chat').then((r) => (r.ok ? r.json() : null)).then((d) => {
      const list = d?.conversations;
      if (!Array.isArray(list) || list.length === 0) return;
      setLive(true);
      setChats(list.map((c: { _id: string; otherParticipant?: { id: string; type: string; name: string }; lastMessage?: { content: string; timestamp: string; senderType: string }; unreadCount?: number }, i: number) => ({
        id: c._id, doctor: c.otherParticipant?.name || 'Doctor', role: c.otherParticipant?.type === 'doctor' ? 'Doctor' : '', color: palette[i % palette.length], unread: c.unreadCount || 0,
        last: c.lastMessage ? time(c.lastMessage.timestamp) : '', messages: [], recipientId: c.otherParticipant?.id, recipientType: c.otherParticipant?.type,
      })));
    }).catch(() => {});
  }, []);

  useEffect(() => {
    if (!live || !active) return;
    fetch(`/api/chat/messages?conversationId=${active}`).then((r) => (r.ok ? r.json() : null)).then((d) => {
      if (!Array.isArray(d?.messages)) return;
      setChats((all) => all.map((c) => (c.id === active ? { ...c, messages: d.messages.map((m: { senderType: string; message: string; timestamp: string }) => ({ from: m.senderType === 'patient' ? 'me' : 'doctor', text: m.message, at: time(m.timestamp) })) } : c)));
    }).catch(() => {});
  }, [live, active]);

  const chat = chats.find((c) => c.id === active);
  useEffect(() => { end.current?.scrollIntoView({ block: 'end' }); }, [chat?.messages.length, active]);

  const pick = (id: string) => { setActive(id); setChats((all) => all.map((c) => (c.id === id ? { ...c, unread: 0 } : c))); };
  const send = async () => {
    const text = draft.trim();
    if (!text || !chat) return;
    setDraft('');
    setChats((all) => all.map((c) => (c.id === chat.id ? { ...c, last: 'Now', messages: [...c.messages, { from: 'me', text, at: 'Now' }] } : c)));
    if (live && chat.recipientId) {
      fetch('/api/chat/messages', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ recipientId: chat.recipientId, recipientType: chat.recipientType || 'doctor', message: text }) }).catch(() => {});
    }
  };

  return (
    <DashboardLayout title="Messages">
      <div className="mx-auto max-w-[1120px] px-4 py-6 sm:px-8 lg:py-8"><div className="grid h-[calc(100dvh-210px)] min-h-[480px] lg:h-[calc(100dvh-64px)] grid-cols-1 overflow-hidden rounded-[26px] border-2 border-[var(--hair)] bg-white md:grid-cols-[320px_minmax(0,1fr)]" style={{ boxShadow: '0 6px 0 var(--hair)' }}>
        <aside className={`flex min-h-0 flex-col border-[var(--hair)] md:border-r-2 ${chat ? 'hidden md:flex' : 'flex'}`}>
          <div className="relative overflow-hidden bg-[var(--sky)] px-5 pb-5 pt-5 text-white">
            <ChatArt className="pointer-events-none absolute bottom-1 right-2 w-[96px]" />
            <h1 className="relative text-[26px] font-black tracking-[-0.03em]">Messages</h1>
            <p className="relative max-w-[175px] text-[14px] font-bold text-white/90">Only the doctors you share with can write to you.</p>
          </div>
          <ul className="min-h-0 flex-1 overflow-y-auto p-2.5">
            {chats.map((c) => {
              const lastMsg = c.messages[c.messages.length - 1];
              const on = c.id === active;
              return (
                <li key={c.id}>
                  <button onClick={() => pick(c.id)} className={`flex w-full items-center gap-3 rounded-[18px] p-3 text-left transition-colors ${on ? 'bg-[var(--sky-soft)]' : 'hover:bg-[var(--soft)]'}`}>
                    <Avatar name={c.doctor} color={c.color} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="truncate text-[15.5px] font-black">{c.doctor}</p>
                        <span className="shrink-0 text-[12px] font-extrabold text-[var(--muted)]">{c.last}</span>
                      </div>
                      <p className={`truncate text-[13.5px] ${c.unread ? 'font-extrabold text-[var(--ink)]' : 'font-bold text-[var(--muted)]'}`}>{lastMsg ? `${lastMsg.from === 'me' ? 'You: ' : ''}${lastMsg.text}` : c.role}</p>
                    </div>
                    {c.unread > 0 && <span className="grid h-6 min-w-6 place-items-center rounded-full bg-[var(--berry)] px-1.5 text-[12px] font-black text-white">{c.unread}</span>}
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        <section className={`min-h-0 flex-col ${chat ? 'flex' : 'hidden md:flex'}`}>
          {!chat ? (
            <div className="grid flex-1 place-items-center p-8"><Empty title="Pick a conversation" sub="Your doctors' replies show up here." /></div>
          ) : (
            <>
              <header className="flex items-center gap-3 border-b-2 border-[var(--hair)] px-4 py-3">
                <button className="grid h-10 w-10 place-items-center rounded-full bg-[var(--soft)] md:hidden" onClick={() => setActive(null)} aria-label="Back to conversations">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="m15 6-6 6 6 6" /></svg>
                </button>
                <Avatar name={chat.doctor} color={chat.color} size={42} />
                <div className="min-w-0">
                  <p className="truncate text-[16px] font-black">{chat.doctor}</p>
                  <p className="truncate text-[13px] font-bold text-[var(--muted)]">{chat.role}</p>
                </div>
              </header>
              <div className="min-h-0 flex-1 space-y-3 overflow-y-auto bg-[var(--soft)] px-4 py-5">
                {chat.messages.map((m, i) => (
                  <div key={i} className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[78%] rounded-[20px] px-4 py-2.5 ${m.from === 'me' ? 'rounded-br-[6px] bg-[var(--sky)] text-white shadow-[0_3px_0_var(--sky-dark)]' : 'rounded-bl-[6px] border-2 border-[var(--hair)] bg-white shadow-[0_3px_0_var(--hair)]'}`}>
                      <p className="text-[15px] font-bold leading-snug">{m.text}</p>
                      <p className={`mt-1 text-right text-[11.5px] font-extrabold ${m.from === 'me' ? 'text-white/75' : 'text-[var(--muted)]'}`}>{m.at}</p>
                    </div>
                  </div>
                ))}
                <div ref={end} />
              </div>
              <form className="flex items-center gap-2.5 border-t-2 border-[var(--hair)] p-3" onSubmit={(e) => { e.preventDefault(); send(); }}>
                <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={`Write to ${chat.doctor}`} aria-label="Message" className="min-w-0 flex-1 rounded-[16px] border-2 border-[var(--hair)] bg-white px-4 py-3 text-[15px] font-bold outline-none placeholder:text-[#A8B3BC] focus:border-[var(--sky)]" />
                <button type="submit" disabled={!draft.trim()} className="btn3d btn-sky px-5 py-3 text-[15px] disabled:opacity-50">Send</button>
              </form>
            </>
          )}
        </section>
      </div>
      </div>
    </DashboardLayout>
  );
}
