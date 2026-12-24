import type { ReactNode } from 'react';

/** The agents in the hero app. Names, colours and roles come from lib/troopers. */
export type Agent = 'pip' | 'rex' | 'wren' | 'scout' | 'nova';
export type ChatId = 'launch' | Agent;
export type TaskState = 'todo' | 'doing' | 'you' | 'done';

export type Attachment =
  | { kind: 'pr'; title: string; meta: string }
  | { kind: 'page' }
  | { kind: 'post'; text: string }
  /** The finished plan. `held` marks a row that still waits for the visitor. */
  | { kind: 'plan'; title: string; rows: { what: string; when: string; held?: boolean }[] };

export type Message = {
  from: Agent | 'you';
  text?: ReactNode;
  attachment?: Attachment;
};

export type Step = {
  /** Milliseconds before this step plays. An agent types during the wait. */
  wait: number;
  message?: Message;
  /** Said instead when the visitor held the posts back. */
  ifDeclined?: string;
  /** A quiet line in the chat: who passed work to whom. */
  handoff?: { from: Agent; to: Agent; what: string };
  tasks?: Partial<Record<TaskId, TaskState>>;
  /** The story stops here until the visitor answers, or a few seconds pass. */
  ask?: { from: Agent; options: string[]; fallback: string };
};

export type TaskId = 'bug' | 'page' | 'posts' | 'replies';

export const TASKS: Record<TaskId, { title: string; agent: Agent }> = {
  bug: { title: 'Fix the checkout bug', agent: 'rex' },
  page: { title: 'Build the launch page', agent: 'wren' },
  posts: { title: 'Write the launch posts', agent: 'scout' },
  replies: { title: 'Prepare support replies', agent: 'nova' },
};

export const STORY: Step[] = [
  { wait: 0, message: { from: 'you', text: 'We launch on Friday at 10. Can you get everything ready?' } },
  { wait: 0, message: { from: 'pip', text: 'On it. I’ll split this up and keep the board current.' }, tasks: { bug: 'todo', page: 'todo', posts: 'todo', replies: 'todo' } },
  { wait: 1400, tasks: { bug: 'doing', page: 'doing' } },
  { wait: 2600, message: { from: 'rex', text: 'Found the checkout bug. Discount codes failed on yearly plans. It’s fixed and the tests pass.', attachment: { kind: 'pr', title: 'Fix discount codes on yearly plans', meta: '3 files changed, 41 tests passed' } }, tasks: { bug: 'done', replies: 'doing' } },
  { wait: 3000, message: { from: 'wren', text: 'Here’s the launch page.', attachment: { kind: 'page' } }, tasks: { page: 'done' } },
  { wait: 1200, handoff: { from: 'wren', to: 'scout', what: 'the page' }, tasks: { posts: 'doing' } },
  { wait: 2600, message: { from: 'scout', text: 'Thanks, Wren. The posts are written. Where should I announce it?' }, tasks: { posts: 'you' } },
  { wait: 500, ask: { from: 'scout', options: ['X', 'LinkedIn', 'Both'], fallback: 'Both' } },
  { wait: 2200, message: { from: 'scout', text: 'Good. This goes out on Friday at 10:00, once you approve it.', attachment: { kind: 'post', text: 'Checkout is faster, yearly plans are here, and your team can try both today.' } } },
  { wait: 400, ask: { from: 'scout', options: ['Approve', 'Not yet'], fallback: 'Approve' } },
  { wait: 1200, tasks: { posts: 'done' } },
  { wait: 2400, message: { from: 'nova', text: 'Support is ready too. I wrote 12 replies for the questions we’ll likely get.' }, tasks: { replies: 'done' } },
  { wait: 2200, message: { from: 'pip', text: 'All four are done. I’ll post a summary here on Friday at noon.', attachment: { kind: 'plan', title: 'Friday launch', rows: [{ what: 'Checkout fix', when: 'Live now' }, { what: 'Launch page', when: 'Fri 10:00' }, { what: 'Posts', when: 'Fri 10:00', held: true }, { what: 'Support replies', when: 'Fri 10:00' }] } }, ifDeclined: 'Three are done. The posts stay here until you approve them.' },
];

/** Private chats. Each prompt is a button, and each has one real answer. */
export const DIRECT: Record<Agent, { opening: string; prompts: { ask: string; answer: string }[] }> = {
  pip: {
    opening: 'Morning. Two things need you today: the refund for Harbor & Co, and a date for the pricing test.',
    prompts: [
      { ask: 'What did everyone finish yesterday?', answer: 'Rex merged two fixes. Nova answered 31 tickets. Scout paused the ad that cost too much.' },
      { ask: 'Move the pricing test to Monday', answer: 'Moved to Monday. I told Scout, because the ads point to it.' },
    ],
  },
  rex: {
    opening: 'The nightly tests passed. One package is out of date, and I have the update ready.',
    prompts: [
      { ask: 'Go ahead and update it', answer: 'Updated on a branch. All 214 tests pass, so it’s ready for your review.' },
      { ask: 'Why was checkout slow?', answer: 'It loaded every plan before showing one. Now it loads the one you picked. 1.9 seconds became 0.4.' },
    ],
  },
  wren: {
    opening: 'I tried the new header in light and dark. Dark needed a stronger border, so I added one.',
    prompts: [
      { ask: 'Does it work on a phone?', answer: 'Yes. I checked four screen sizes and moved the button up on the smallest.' },
      { ask: 'Make the headline shorter', answer: 'Done. It went from eleven words to five.' },
    ],
  },
  scout: {
    opening: 'The second ad is winning. It brings signups at $14 each, against $31 for the first.',
    prompts: [
      { ask: 'Stop the first ad', answer: 'Stopped. Its budget went to the second one, inside the limit you set.' },
      { ask: 'What should we test next?', answer: 'The headline. Four people used the same words in support chats, so I would try theirs.' },
    ],
  },
  nova: {
    opening: 'I cleared 18 tickets overnight. Three replies are waiting for your OK.',
    prompts: [
      { ask: 'Show me the hardest one', answer: 'Harbor & Co were charged twice. I wrote an apology and prepared a refund. It needs your yes.' },
      { ask: 'Send all three', answer: 'Sent. I’ll tell you if anyone writes back.' },
    ],
  },
};

export const AGENTS: Agent[] = ['pip', 'rex', 'wren', 'scout', 'nova'];
