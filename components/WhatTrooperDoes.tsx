'use client';

import { useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { Check, FileText, Lock, Mail, Repeat } from 'lucide-react';

import TrooperAvatar from '@/components/ui/TrooperAvatar';
import { getTrooper } from '@/lib/troopers';
import { useReducedMotion } from '@/lib/useReducedMotion';

const face = (handle: string, size: number, live = false) => <TrooperAvatar trooper={getTrooper(handle)!} size={size} live={live} cycle={live} />;

/** One idea, one picture. The picture sits on a tinted field and the words sit under it. */
function Tile({ title, body, children, className = '', tint }: { title: string; body: string; children: ReactNode; className?: string; tint: string }) {
  return (
    <article className={`flex flex-col overflow-hidden rounded-3xl bg-canvas-warm ${className}`}>
      <div className={`flex h-56 items-center justify-center overflow-hidden px-6 ${tint}`}>{children}</div>
      <div className="p-6">
        <h3 className="text-lg font-semibold tracking-tight text-ink">{title}</h3>
        <p className="mt-1.5 text-pretty text-[15px] leading-relaxed text-ink-muted">{body}</p>
      </div>
    </article>
  );
}

const TEAM: { handle: string; job: string }[] = [
  { handle: 'rex', job: 'Fixing the checkout bug' },
  { handle: 'wren', job: 'Designing the launch page' },
  { handle: 'scout', job: 'Testing two new ads' },
  { handle: 'nova', job: 'Answering 18 tickets' },
  { handle: 'pip', job: 'Writing the Monday report' },
];

function TeamPicture() {
  const [active, setActive] = useState(0);
  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-5">
      <div className="flex gap-1 sm:gap-3">
        {TEAM.map((member, index) => (
          <button
            key={member.handle}
            type="button"
            onMouseEnter={() => setActive(index)}
            onFocus={() => setActive(index)}
            onClick={() => setActive(index)}
            aria-label={`${getTrooper(member.handle)!.name}: ${member.job}`}
            className={`rounded-2xl p-1.5 transition-transform duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink ${active === index ? '-translate-y-1.5 scale-110' : 'opacity-80'}`}
          >
            {face(member.handle, 52, true)}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.p key={active} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.16 }} className="rounded-full bg-white px-4 py-2 text-sm text-ink shadow-xs ring-1 ring-black/[0.06]">
          <strong className="font-semibold">{getTrooper(TEAM[active].handle)!.name}</strong> is {TEAM[active].job[0].toLowerCase() + TEAM[active].job.slice(1)}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

function ApprovalPicture() {
  const [sent, setSent] = useState(false);
  return (
    <div className="w-full max-w-[17rem] rounded-2xl bg-white p-4 shadow-xs ring-1 ring-black/[0.06]">
      <p className="flex items-center gap-2 text-[13px] font-medium text-ink"><Mail className="h-4 w-4 text-ink-faint" aria-hidden /> Refund for Harbor &amp; Co</p>
      <p className="mt-1.5 text-[13px] leading-relaxed text-ink-muted">Nova wants to refund $240.</p>
      <button type="button" onClick={() => setSent((value) => !value)} className={`mt-3 inline-flex min-h-9 w-full items-center justify-center gap-1.5 rounded-full text-[13px] font-semibold transition-colors ${sent ? 'bg-ok-50 text-ok-700' : 'btn-ink'}`}>
        {sent ? <><Check className="h-4 w-4" aria-hidden /> Approved</> : 'Approve'}
      </button>
    </div>
  );
}

function MemoryPicture() {
  const facts = ['Harbor & Co pays yearly', 'Refunds over $100 need a yes', 'Priya approves releases'];
  const ref = useRef<HTMLUListElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  return (
    <ul ref={ref} className="w-full max-w-[17rem] space-y-2">
      {facts.map((fact, index) => (
        <motion.li key={fact} initial={false} animate={seen || reduced ? { opacity: 1, x: 0 } : { opacity: 0, x: -14 }} transition={{ delay: index * 0.16, duration: 0.4 }} className="flex items-center gap-2.5 rounded-xl bg-white px-3.5 py-2.5 text-[13px] text-ink shadow-xs ring-1 ring-black/[0.06]">
          <FileText className="h-3.5 w-3.5 shrink-0 text-ink-faint" aria-hidden /> {fact}
        </motion.li>
      ))}
    </ul>
  );
}

function RoutinePicture() {
  const days = ['M', 'T', 'W', 'T', 'F'];
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  return (
    <div ref={ref} className="w-full max-w-[17rem] rounded-2xl bg-white p-4 shadow-xs ring-1 ring-black/[0.06]">
      <p className="flex items-center gap-2 text-[13px] font-medium text-ink"><Repeat className="h-4 w-4 text-ink-faint" aria-hidden /> Sort the inbox at 8:00</p>
      <div className="mt-4 flex justify-between">
        {days.map((day, index) => (
          <span key={index} className="flex flex-col items-center gap-1.5 text-xs text-ink-faint">
            {day}
            <motion.span initial={false} animate={seen || reduced ? { scale: 1 } : { scale: 0 }} transition={{ delay: 0.2 + index * 0.13, type: 'spring', stiffness: 380, damping: 20 }} className="flex h-8 w-8 items-center justify-center rounded-full bg-ok-50 text-ok-700">
              <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden />
            </motion.span>
          </span>
        ))}
      </div>
    </div>
  );
}

function PrivatePicture() {
  return (
    <div className="flex items-center gap-4">
      <span className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white shadow-xs ring-1 ring-black/[0.06]"><Lock className="h-8 w-8 text-ink" strokeWidth={1.6} aria-hidden /></span>
      <ul className="space-y-2 text-[13px] font-medium text-ink">
        {['Your server', 'Your keys', 'Your files'].map((item) => (
          <li key={item} className="flex items-center gap-2"><Check className="h-4 w-4 text-ok-600" strokeWidth={2.5} aria-hidden />{item}</li>
        ))}
      </ul>
    </div>
  );
}

/** The whole product on one screen. Details live on the feature pages. */
export default function WhatTrooperDoes() {
  return (
    <div>
      <h2 className="h2-section">Hand off the work, keep the final say</h2>
      <p className="lede">Every agent has a job, and every job is on the board. Open one to see what’s been done, or step in and change it.</p>
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        <Tile className="md:col-span-2 lg:col-span-4" tint="bg-blue-50" title="Give every job an owner" body="Rex fixes the bug, Wren builds the page, Scout writes the posts. When one finishes, the next one picks it up.">
          <TeamPicture />
        </Tile>
        <Tile className="lg:col-span-2" tint="bg-amber-50" title="Decide what needs your yes" body="Refunds, customer emails, releases. Pick the steps that wait for you.">
          <ApprovalPicture />
        </Tile>
        <Tile className="lg:col-span-2" tint="bg-purple-50" title="Explain things once" body="Tell one agent how you handle refunds and the others know it too.">
          <MemoryPicture />
        </Tile>
        <Tile className="lg:col-span-2" tint="bg-green-50" title="Start the day with it done" body="Set a job to repeat, and your inbox is sorted before you open it.">
          <RoutinePicture />
        </Tile>
        <Tile className="md:col-span-2 lg:col-span-2" tint="bg-sky-50" title="Choose where it runs" body="On a private server we look after, or on a machine you own.">
          <PrivatePicture />
        </Tile>
      </div>
    </div>
  );
}
