'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion, useInView } from 'framer-motion';
import {
  ArrowUp, Brain, Check, CheckCircle2, CircleDashed, GitPullRequest, Hand, Hash, Inbox, KanbanSquare, LoaderCircle,
  MessagesSquare, Pause, Play, Plus, Puzzle, RotateCcw, Search, Settings, type LucideIcon,
} from 'lucide-react';

import TrooperAvatar from '@/components/ui/TrooperAvatar';
import { trooperLogomarkForSize } from '@/lib/trooperLogomark';
import { getTrooper } from '@/lib/troopers';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { AGENTS, DIRECT, STORY, TASKS, type Agent, type Attachment, type ChatId, type Message, type TaskId, type TaskState } from './story';

/** How long a question waits before the story answers it. */
const ASK_WAIT = 7000;
const REPLAY_WAIT = 14000;
/** The server renders this much, so the app is never empty. */
const FIRST_STEP = 3;

const COLUMNS: { id: TaskState; label: string; icon: LucideIcon; tone: string }[] = [
  { id: 'you', label: 'Needs you', icon: Hand, tone: 'text-amber-600' },
  { id: 'doing', label: 'Working', icon: LoaderCircle, tone: 'text-blue-600' },
  { id: 'todo', label: 'To do', icon: CircleDashed, tone: 'text-ink-faint' },
  { id: 'done', label: 'Done', icon: CheckCircle2, tone: 'text-ok-600' },
];

const RAIL: LucideIcon[] = [MessagesSquare, KanbanSquare, Inbox, Brain, Puzzle];

const ease = [0.22, 1, 0.36, 1] as const;
const person = (agent: Agent) => getTrooper(agent)!;

function Face({ agent, size, busy }: { agent: Agent; size: number; busy?: boolean }) {
  return <TrooperAvatar trooper={person(agent)} size={size} live={busy !== undefined} animation={busy ? 'working' : 'idle'} />;
}

function Dots() {
  return (
    <span className="hero-app-dots inline-flex items-center gap-1" aria-label="typing">
      <i /><i /><i />
    </span>
  );
}

function AttachmentCard({ item, held }: { item: Attachment; held?: boolean }) {
  if (item.kind === 'plan') {
    return (
      <table className="mt-2 w-full max-w-sm overflow-hidden rounded-xl bg-white text-left text-[13px] ring-1 ring-black/[0.08]">
        <caption className="sr-only">{item.title}</caption>
        <tbody>
          {item.rows.map((row, index) => {
            const waits = held && row.held;
            return (
              <motion.tr key={row.what} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, delay: 0.15 + index * 0.12 }} className="border-b border-black/[0.06] last:border-0">
                <th scope="row" className="px-3 py-2 font-medium text-ink">{row.what}</th>
                <td className={`px-3 py-2 text-right ${waits ? 'text-amber-700' : 'text-ink-muted'}`}>{waits ? 'Waiting for you' : row.when}</td>
                <td className="w-8 py-2 pr-3">{waits ? <Hand className="h-3.5 w-3.5 text-amber-600" aria-hidden /> : <Check className="h-3.5 w-3.5 text-ok-600" aria-hidden />}</td>
              </motion.tr>
            );
          })}
        </tbody>
      </table>
    );
  }
  if (item.kind === 'pr') {
    return (
      <div className="mt-2 flex max-w-sm items-center gap-3 rounded-xl bg-white p-3 ring-1 ring-black/[0.08]">
        <GitPullRequest className="h-4 w-4 shrink-0 text-ok-600" aria-hidden />
        <span className="min-w-0">
          <span className="block truncate text-[13px] font-medium text-ink">{item.title}</span>
          <span className="block text-xs text-ink-faint">{item.meta}</span>
        </span>
      </div>
    );
  }
  if (item.kind === 'post') {
    return (
      <blockquote className="mt-2 max-w-sm rounded-xl bg-white p-3 text-[13px] leading-relaxed text-ink ring-1 ring-black/[0.08]">
        {item.text}
      </blockquote>
    );
  }
  return (
    <div className="keep-light mt-2 w-56 overflow-hidden rounded-xl ring-1 ring-black/[0.08]" role="img" aria-label="A small preview of the launch page">
      <div className="flex h-28 flex-col items-center justify-center gap-1.5 bg-gradient-to-b from-[#3a8fe0] to-[#d9ecfb]">
        <motion.span className="h-2 w-28 rounded-full bg-white" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.5, delay: 0.15, ease }} />
        <motion.span className="h-1.5 w-20 rounded-full bg-white/70" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.5, delay: 0.3, ease }} />
        <motion.span className="mt-1.5 h-3.5 w-12 rounded-full bg-[#14233a]" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.4, delay: 0.5, ease }} />
      </div>
      <p className="bg-white px-3 py-2 text-xs text-ink-muted">launch page, ready to review</p>
    </div>
  );
}

function Bubble({ message, still, held }: { message: Message; still: boolean; held?: boolean }) {
  const mine = message.from === 'you';
  return (
    <motion.li
      initial={still ? false : { opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.32, ease }}
      className={`flex gap-2.5 ${mine ? 'justify-end' : ''}`}
      style={{ transformOrigin: mine ? '100% 100%' : '0% 100%' }}
    >
      {mine ? null : <span className="mt-5 w-8 shrink-0"><Face agent={message.from as Agent} size={32} /></span>}
      <div className={mine ? 'max-w-[78%]' : 'min-w-0 max-w-[82%]'}>
        {mine ? null : (
          <p className="mb-1 text-xs font-medium text-ink-muted">
            {person(message.from as Agent).name} <span className="font-normal text-ink-faint">{person(message.from as Agent).role}</span>
          </p>
        )}
        {message.text ? (
          <p className={`w-fit text-pretty rounded-2xl px-3.5 py-2.5 text-[14px] leading-relaxed ${mine ? 'btn-ink ml-auto rounded-br-md' : 'rounded-tl-md bg-canvas-warm text-ink'}`}>
            {message.text}
          </p>
        ) : null}
        {message.attachment ? <AttachmentCard item={message.attachment} held={held} /> : null}
      </div>
    </motion.li>
  );
}

function Typing({ agent }: { agent: Agent }) {
  return (
    <motion.li initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.1 } }} className="flex items-end gap-2.5">
      <Face agent={agent} size={32} busy />
      <span className="rounded-2xl rounded-bl-md bg-canvas-warm px-3.5 py-3"><Dots /></span>
    </motion.li>
  );
}

/**
 * The product in the hero: a real, small version of the app. A launch plays out in the
 * channel while the board keeps up. Visitors can answer the agents, open a private chat,
 * and ask questions there. It plays only while it is on screen, and can be paused.
 */
export default function HeroApp() {
  const root = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const inView = useInView(root, { amount: 0.25 });
  const reduced = useReducedMotion();

  const [step, setStep] = useState(FIRST_STEP);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [paused, setPaused] = useState(false);
  const [chat, setChat] = useState<ChatId>('launch');
  const [phoneView, setPhoneView] = useState<'chat' | 'board'>('chat');
  const [direct, setDirect] = useState<Record<Agent, number[]>>({ pip: [], rex: [], wren: [], scout: [], nova: [] });
  const [replying, setReplying] = useState<Agent | null>(null);
  const [unread, setUnread] = useState<Record<ChatId, number>>({ launch: 0, pip: 0, rex: 1, wren: 0, scout: 0, nova: 3 });

  // Reduced motion shows the finished story at once.
  const shown = reduced ? STORY.length : step;
  const finished = shown >= STORY.length;
  const next = STORY[shown];
  const waitingFor = !reduced && shown > 0 && STORY[shown - 1].ask && !answers[shown - 1] ? shown - 1 : null;

  const answer = useCallback((at: number, option: string) => {
    setAnswers((current) => (current[at] ? current : { ...current, [at]: option }));
  }, []);

  const replay = useCallback(() => {
    setAnswers({});
    setStep(FIRST_STEP);
    setPaused(false);
    setChat('launch');
  }, []);

  useEffect(() => {
    if (reduced || paused || !inView) return;
    if (waitingFor !== null) {
      const timer = setTimeout(() => answer(waitingFor, STORY[waitingFor].ask!.fallback), ASK_WAIT);
      return () => clearTimeout(timer);
    }
    if (finished) {
      if (chat !== 'launch') return;
      const timer = setTimeout(replay, REPLAY_WAIT);
      return () => clearTimeout(timer);
    }
    const timer = setTimeout(() => {
      const message = STORY[step].message;
      if (chat !== 'launch' && message) setUnread((current) => ({ ...current, launch: current.launch + 1 }));
      setStep(step + 1);
    }, STORY[step].wait);
    return () => clearTimeout(timer);
  }, [answer, chat, finished, inView, paused, reduced, replay, step, waitingFor]);

  // "Not yet" is a real answer: the post stays with the visitor.
  const declined = Object.values(answers).includes('Not yet');

  const tasks = useMemo(() => {
    const state: Partial<Record<TaskId, TaskState>> = {};
    STORY.slice(0, shown).forEach((item) => Object.assign(state, item.tasks));
    if (declined && state.posts === 'done') state.posts = 'you';
    return state;
  }, [shown, declined]);

  const busy = useMemo(() => {
    const set = new Set<Agent>();
    (Object.keys(tasks) as TaskId[]).forEach((id) => { if (tasks[id] === 'doing') set.add(TASKS[id].agent); });
    return set;
  }, [tasks]);

  const typing: Agent | null = chat === 'launch'
    ? (!reduced && !finished && waitingFor === null && next?.message && next.message.from !== 'you' && next.wait > 900 ? next.message.from : null)
    : replying === chat ? replying : null;

  // Keep the newest message in view without moving the page.
  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduced ? 'auto' : 'smooth' });
  }, [shown, answers, typing, chat, direct, reduced]);

  useEffect(() => {
    if (!replying) return;
    const timer = setTimeout(() => setReplying(null), reduced ? 0 : 1300);
    return () => clearTimeout(timer);
  }, [replying, reduced]);

  const open = (id: ChatId) => {
    setChat(id);
    setPhoneView('chat');
    setUnread((current) => ({ ...current, [id]: 0 }));
  };

  const ask = (agent: Agent, index: number) => {
    setDirect((current) => ({ ...current, [agent]: [...current[agent], index] }));
    setReplying(agent);
  };

  const lastLine = (id: ChatId): string => {
    if (id !== 'launch') {
      const sent = direct[id];
      const last = sent[sent.length - 1];
      return last === undefined || replying === id ? DIRECT[id].opening : DIRECT[id].prompts[last].answer;
    }
    for (let i = shown - 1; i >= 0; i -= 1) {
      const { message, ifDeclined } = STORY[i];
      if (message) return `${message.from === 'you' ? 'You' : person(message.from).name}: ${declined && ifDeclined ? ifDeclined : message.text}`;
    }
    return '';
  };

  const openTasks = (Object.values(tasks) as TaskState[]).filter((state) => state !== 'done').length;
  const prompts = chat === 'launch' ? [] : DIRECT[chat].prompts.map((prompt, index) => ({ ...prompt, index })).filter(({ index }) => !direct[chat].includes(index));

  const chatRow = (id: ChatId) => {
    const agent = id === 'launch' ? null : person(id);
    return (
      <li key={id}>
        <button
          type="button"
          onClick={() => open(id)}
          aria-pressed={chat === id}
          className={`flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition-colors ${chat === id ? 'bg-white shadow-xs ring-1 ring-black/[0.06]' : 'hover:bg-black/[0.04]'}`}
        >
          <span className="relative flex h-9 w-9 shrink-0 items-center justify-center">
            {agent ? <Face agent={id as Agent} size={36} busy={busy.has(id as Agent)} /> : (
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 text-blue-700"><Hash className="h-4 w-4" aria-hidden /></span>
            )}
          </span>
          <span className="min-w-0 flex-1">
            <span className="flex items-baseline gap-1.5">
              <span className="truncate text-[13.5px] font-semibold text-ink">{agent ? agent.name : 'launch'}</span>
              <span className="truncate text-xs text-ink-faint">{agent ? agent.role : '5 agents'}</span>
            </span>
            <span className="block truncate text-xs text-ink-muted">
              {agent && busy.has(id as Agent) ? <span className="text-blue-600">Working on it</span> : lastLine(id)}
            </span>
          </span>
          {unread[id] ? (
            <motion.span key={unread[id]} initial={{ scale: 0.5 }} animate={{ scale: 1 }} className="flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1.5 text-[11px] font-semibold text-white">
              {unread[id]}<span className="sr-only"> unread</span>
            </motion.span>
          ) : null}
        </button>
      </li>
    );
  };

  return (
    <div ref={root} className="hero-app flex h-full bg-surface text-left text-ink">
      {/* Rail: decoration, so it stays out of the tab order. */}
      <div className="hidden w-14 shrink-0 flex-col items-center gap-1.5 border-r border-black/[0.06] bg-canvas-warm py-4 md:flex" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={trooperLogomarkForSize(26)} alt="" width={26} height={26} className="mb-3" />
        {RAIL.map((Icon, index) => (
          <span key={index} className={`flex h-9 w-9 items-center justify-center rounded-xl ${index === 0 ? 'bg-white text-ink shadow-xs ring-1 ring-black/[0.06]' : 'text-ink-faint'}`}>
            <Icon className="h-[18px] w-[18px]" />
          </span>
        ))}
        <Settings className="mt-auto h-[18px] w-[18px] text-ink-faint" />
      </div>

      {/* Chats */}
      <div className="hidden w-64 shrink-0 flex-col border-r border-black/[0.06] bg-canvas-section p-3 md:flex">
        <div className="flex h-9 items-center gap-2 rounded-xl bg-black/[0.04] px-3 text-[13px] text-ink-faint" aria-hidden>
          <Search className="h-3.5 w-3.5" /> Search
        </div>
        <p className="mt-4 px-2.5 text-xs font-medium text-ink-faint">Channels</p>
        <ul className="mt-1">{chatRow('launch')}</ul>
        <p className="mt-4 px-2.5 text-xs font-medium text-ink-faint">Your team</p>
        <ul className="mt-1 space-y-0.5">{AGENTS.map(chatRow)}</ul>
      </div>

      {/* Conversation */}
      <div className={`min-w-0 flex-1 flex-col ${phoneView === 'chat' ? 'flex' : 'hidden lg:flex'}`}>
        <div className="flex h-14 shrink-0 items-center gap-2.5 border-b border-black/[0.06] px-4 sm:px-5">
          {chat === 'launch' ? <Hash className="h-4 w-4 text-ink-faint" aria-hidden /> : <Face agent={chat} size={26} />}
          <p className="truncate text-[15px] font-semibold">{chat === 'launch' ? 'launch' : person(chat).name}</p>
          <span className="truncate text-[13px] text-ink-faint">{chat === 'launch' ? 'Friday launch' : person(chat).role}</span>
          {chat !== 'launch' ? (
            <button type="button" onClick={() => open('launch')} className="ml-auto rounded-full px-3 py-1.5 text-[13px] font-medium text-ink-muted hover:bg-canvas-warm md:hidden">Back</button>
          ) : null}
          <button
            type="button"
            onClick={() => setPhoneView('board')}
            className={`${chat === 'launch' ? 'ml-auto' : 'md:ml-auto'} inline-flex items-center gap-1.5 rounded-full bg-canvas-warm px-3 py-1.5 text-[13px] font-medium text-ink lg:hidden`}
          >
            <KanbanSquare className="h-3.5 w-3.5" aria-hidden /> Board {openTasks ? <span className="text-ink-faint">{openTasks}</span> : null}
          </button>
        </div>

        <div ref={scroller} className="hero-app-scroll min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-5" tabIndex={0} role="region" aria-label={chat === 'launch' ? 'Example chat: launch channel' : `Example chat with ${person(chat).name}`}>
          <ul className="flex flex-col gap-4">
            {chat === 'launch' ? STORY.slice(0, shown).map((item, index) => {
              if (item.message) {
                const message = declined && item.ifDeclined ? { ...item.message, text: item.ifDeclined } : item.message;
                return <Bubble key={index} message={message} still={index < FIRST_STEP || reduced} held={declined} />;
              }
              if (item.handoff) {
                return (
                  <motion.li key={index} initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3 text-xs text-ink-faint">
                    <span className="h-px flex-1 bg-black/[0.08]" />
                    <span className="inline-flex items-center gap-1.5">
                      <Face agent={item.handoff.from} size={18} /> {person(item.handoff.from).name} gave {item.handoff.what} to {person(item.handoff.to).name} <Face agent={item.handoff.to} size={18} />
                    </span>
                    <span className="h-px flex-1 bg-black/[0.08]" />
                  </motion.li>
                );
              }
              if (item.ask) {
                const picked = answers[index] ?? (reduced ? item.ask.fallback : undefined);
                if (picked) return <Bubble key={index} message={{ from: 'you', text: picked }} still={reduced} />;
                return (
                  <motion.li key={`${index}-ask`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap gap-2 pl-[42px]">
                    {item.ask.options.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => answer(index, option)}
                        className={`min-h-9 rounded-full px-4 text-[13px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${option === item.ask!.fallback ? 'btn-ink hero-app-nudge' : 'text-ink ring-1 ring-black/[0.14] hover:bg-canvas-warm'}`}
                      >
                        {option}
                      </button>
                    ))}
                  </motion.li>
                );
              }
              return null;
            }) : (
              <>
                <Bubble key={`${chat}-open`} message={{ from: chat, text: DIRECT[chat].opening }} still />
                {direct[chat].flatMap((index, at) => {
                  const pending = replying === chat && at === direct[chat].length - 1;
                  return [
                    <Bubble key={`${chat}-${index}-q`} message={{ from: 'you', text: DIRECT[chat].prompts[index].ask }} still={reduced} />,
                    pending ? null : <Bubble key={`${chat}-${index}-a`} message={{ from: chat, text: DIRECT[chat].prompts[index].answer }} still={reduced} />,
                  ];
                })}
              </>
            )}
            <AnimatePresence>{typing ? <Typing key={`typing-${typing}`} agent={typing} /> : null}</AnimatePresence>
          </ul>
        </div>

        <div className="shrink-0 px-4 pb-4 sm:px-5 sm:pb-5">
          {prompts.length && !replying ? (
            <div className="mb-2.5 flex flex-wrap gap-2">
              {prompts.map((prompt) => (
                <button key={prompt.index} type="button" onClick={() => ask(chat as Agent, prompt.index)} className="min-h-9 rounded-full px-3.5 text-left text-[13px] font-medium text-ink ring-1 ring-black/[0.14] transition-colors hover:bg-canvas-warm">
                  {prompt.ask}
                </button>
              ))}
            </div>
          ) : null}
          <div className="flex h-12 items-center gap-3 rounded-full bg-canvas-warm pl-4 pr-1.5 text-[14px] text-ink-faint" aria-hidden>
            <Plus className="h-4 w-4" />
            <span className="flex-1 truncate">Message {chat === 'launch' ? '#launch' : person(chat).name}</span>
            <span className="btn-ink flex h-9 w-9 items-center justify-center rounded-full"><ArrowUp className="h-4 w-4" /></span>
          </div>
        </div>
      </div>

      {/* Board */}
      <div className={`w-full shrink-0 flex-col border-black/[0.06] bg-canvas-section lg:w-[19rem] lg:border-l ${phoneView === 'board' ? 'flex md:w-auto md:flex-1 lg:flex-none' : 'hidden lg:flex'}`}>
        <div className="flex h-14 shrink-0 items-center gap-2 border-b border-black/[0.06] px-4">
          <KanbanSquare className="h-4 w-4 text-ink-faint" aria-hidden />
          <p className="text-[15px] font-semibold">Board</p>
          <span className="text-[13px] text-ink-faint">{openTasks ? `${openTasks} open` : 'All done'}</span>
          {!reduced ? (
            <button
              type="button"
              onClick={finished ? replay : () => setPaused((value) => !value)}
              aria-label={finished ? 'Play the example again' : paused ? 'Play the example' : 'Pause the example'}
              className="ml-auto flex h-9 w-9 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-black/[0.05]"
            >
              {finished ? <RotateCcw className="h-4 w-4" aria-hidden /> : paused ? <Play className="h-4 w-4" aria-hidden /> : <Pause className="h-4 w-4" aria-hidden />}
            </button>
          ) : null}
          <button type="button" onClick={() => setPhoneView('chat')} className={`rounded-full bg-black/[0.05] px-3 py-1.5 text-[13px] font-medium text-ink lg:hidden ${reduced ? 'ml-auto' : ''}`}>Chat</button>
        </div>
        <LayoutGroup>
          <div className="hero-app-scroll min-h-0 flex-1 overflow-y-auto p-3">
            {COLUMNS.map((column) => {
              const ids = (Object.keys(TASKS) as TaskId[]).filter((id) => tasks[id] === column.id);
              if (!ids.length) return null;
              return (
                <motion.section key={column.id} layout={!reduced} transition={{ duration: 0.45, ease }} className="mb-4">
                  <h3 className="flex items-center gap-1.5 px-1 pb-2 text-xs font-semibold text-ink-muted">
                    <column.icon className={`h-3.5 w-3.5 ${column.tone}`} aria-hidden /> {column.label}
                    <span className="font-normal text-ink-faint">{ids.length}</span>
                  </h3>
                  <ul className="space-y-2">
                    {ids.map((id) => {
                      const task = TASKS[id];
                      return (
                        <motion.li key={id} layoutId={reduced ? undefined : `task-${id}`} transition={{ duration: 0.45, ease }}>
                          <button type="button" onClick={() => open(task.agent)} className="block w-full rounded-xl bg-white p-3 text-left shadow-xs ring-1 ring-black/[0.06] transition-shadow hover:shadow-xl">
                            <span className={`block text-[13.5px] font-medium ${column.id === 'done' ? 'text-ink-muted' : 'text-ink'}`}>{task.title}</span>
                            <span className="mt-2.5 flex items-center gap-1.5 text-xs text-ink-muted">
                              <Face agent={task.agent} size={18} /> {person(task.agent).name}
                              {column.id === 'done' ? <Check className="ml-auto h-3.5 w-3.5 text-ok-600" strokeWidth={2.5} aria-hidden /> : null}
                              {column.id === 'you' ? <span className="ml-auto font-medium text-amber-700">Waiting for you</span> : null}
                            </span>
                            {column.id === 'doing' ? <span className="hero-app-progress mt-2.5 block" aria-hidden /> : null}
                          </button>
                        </motion.li>
                      );
                    })}
                  </ul>
                </motion.section>
              );
            })}
          </div>
        </LayoutGroup>
      </div>
    </div>
  );
}
