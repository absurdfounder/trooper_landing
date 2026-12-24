import { COMPARISON_LIST, type ComparisonListItem } from '@/lib/comparisonList';

/**
 * The head-to-head pages under /alternatives.
 *
 * Every fact about another product comes from that product's own site, docs or repository,
 * and each page lists where. When you change a fact, open the source again and move
 * COMPARISONS_CHECKED. Mark the other product as better wherever it is.
 */
export const COMPARISONS_CHECKED = '24 December 2026';
export const COMPARISONS_CHECKED_ISO = '2026-12-24';

export type TopicKey =
  | 'models'
  | 'where'
  | 'off'
  | 'agents'
  | 'work'
  | 'approvals'
  | 'memory'
  | 'chat'
  | 'team'
  | 'data'
  | 'apps'
  | 'source'
  | 'price';

/** Trooper's side of the table. Written once, so every page says the same thing. */
export const TROOPER_FACTS: Record<TopicKey, { label: string; trooper: string }> = {
  models: { label: 'Models and plans', trooper: 'Your Claude, ChatGPT, Gemini or Cursor plan, your own API keys, or Trooper credits.' },
  where: { label: 'Where agents work', trooper: 'On a private cloud computer for your workspace, or on a machine you own.' },
  off: { label: 'When your computer is off', trooper: 'The hosted workspace keeps working. A self install stops when its machine does.' },
  agents: { label: 'Agents', trooper: 'As many as you need. Each has a role, and they hand work to each other.' },
  work: { label: 'Following the work', trooper: 'A shared board. Open a task to see its steps, files and result.' },
  approvals: { label: 'Approvals', trooper: 'You choose which actions wait for a person.' },
  memory: { label: 'Memory', trooper: 'One company memory that every agent reads.' },
  chat: { label: 'Chat apps', trooper: 'Slack, WhatsApp, Telegram, Discord, Signal, iMessage and email.' },
  team: { label: 'People', trooper: 'Your team shares the same agents, board and memory.' },
  data: { label: 'Your data', trooper: 'On your workspace’s own server, or on your computer with a self install.' },
  apps: { label: 'Where you can use it', trooper: 'Web and Mac today. Windows, iPhone and Android are coming soon.' },
  source: { label: 'Source code', trooper: 'Built on OpenClaw, which is open source.' },
  price: { label: 'Price', trooper: '$25 per person a month after a 7-day trial, or $149 once to install it yourself. Model use is extra.' },
};

export type CompareRow = { label: string; trooper: string; them: string; better?: 'trooper' | 'them' };
export type CompareSection = { title: string; trooper: string; them: string };
export type CompareFaq = { question: string; answer: string };
export type CompareSource = { label: string; href: string };

export type Comparison = ComparisonListItem & {
  pay: string;
  runs: string;
  group: 'teammates' | 'open' | 'specialist';
  title: string;
  description: string;
  metaDescription: string;
  short: string;
  chooseTrooper: string[];
  chooseThem: string[];
  rows: CompareRow[];
  difference: string[];
  sections: CompareSection[];
  faqs: CompareFaq[];
  sources: CompareSource[];
};

type Them = Partial<Record<TopicKey, string | [text: string, better: 'trooper' | 'them']>>;

const rows = (them: Them): CompareRow[] =>
  (Object.keys(TROOPER_FACTS) as TopicKey[]).flatMap((key) => {
    const cell = them[key];
    if (!cell) return [];
    const [text, better] = Array.isArray(cell) ? cell : [cell, undefined];
    return [{ ...TROOPER_FACTS[key], them: text, better }];
  });

const PAGES: Omit<Comparison, 'name' | 'what' | 'logo'>[] = [
  {
    slug: 'grok-bot',
    pay: 'From $30 a month, with X Premium',
    runs: 'Cloud computer in the US',
    group: 'teammates',
    title: 'Trooper vs Grok Bot',
    description: 'Both give you AI teammates that work on their own computer and pass jobs around. Trooper lets you pick the models and where it runs.',
    metaDescription: 'Trooper vs Grok Bot: models, hosting, team price, approvals and apps, side by side. Checked against Grok’s own docs.',
    short: 'Grok Bot is quick to start if you already pay for X Premium or SuperGrok. The model is chosen for you and the work happens on a cloud computer in the US. Trooper costs $25 per person, runs on the AI plans you already have, and can live on your own machine.',
    chooseTrooper: [
      'You want to choose the model, or already pay for Claude, ChatGPT, Gemini or Cursor.',
      'Your team wants one shared memory and one task board.',
      'You need to decide where the work runs.',
    ],
    chooseThem: [
      'You already pay for X Premium, Super or Ultra.',
      'You want finished phone apps today.',
      'You would rather not think about models at all.',
    ],
    rows: rows({
      models: ['Picked for you by Grok Build.', 'trooper'],
      where: ['A cloud computer in the US, one per member. Your Bots share it.', 'trooper'],
      off: 'Keeps working in the cloud.',
      agents: 'Several Bots that hand work off. Group chats hold two to six.',
      work: ['Chats, group chats and threads.', 'trooper'],
      approvals: 'Asks before sensitive steps, or reviews them automatically.',
      chat: ['Slack and X.', 'trooper'],
      team: 'Team seats, with Bots you can share.',
      data: 'Not used for training while Privacy Mode is on.',
      apps: ['Desktop and mobile apps, on every plan that includes it.', 'them'],
      price: 'Included with X Premium at $30, Super at $100 or Ultra at $200 a month. The $8 Plus plan does not include it.',
    }),
    difference: [
      'The two products feel alike in a chat. You ask for something, a teammate picks it up, and another joins when it needs help.',
      'What differs is who decides. With Grok Bot, the model and the computer come as a set. With Trooper, you bring the plan you already pay for, and you can move the whole workspace to a machine you own.',
    ],
    sections: [
      { title: 'Models', trooper: 'Give a coding agent Claude and a research agent Gemini. Change your mind later, and the chats and memory stay.', them: 'Grok Build selects the model for each job. There is nothing to set up, and nothing to choose.' },
      { title: 'The computer', trooper: 'The hosted workspace has its own server. A self install runs on your laptop or a virtual machine.', them: 'Each member gets a small virtual computer with a browser, files and a terminal. It stays the same between jobs.' },
      { title: 'Working as a team', trooper: 'People and agents share one board, so anyone can see what is moving and what is stuck.', them: 'You can share a Bot with a teammate, and use a team Bot in Slack. Approval requests do not appear in group chats.' },
    ],
    faqs: [
      { question: 'Can Trooper use Grok models?', answer: 'Yes, with your own API key. You can use it next to Claude, ChatGPT and Gemini in the same workspace.' },
      { question: 'Is Grok Bot cheaper than Trooper?', answer: 'It depends on what you already pay for. If you have X Premium, Grok Bot is included. If you do not, it starts at $30 a month. Trooper is $25 per person a month, and model use is extra.' },
      { question: 'Can Grok Bot run on my own computer?', answer: 'Mostly no. Its main home is a cloud computer in the US. The docs also mention Bots that run on your own computer, but those cannot join a group chat with Bots that teammates share.' },
    ],
    sources: [
      { label: 'Grok Bot overview', href: 'https://docs.grok.com/grok-bot/overview' },
      { label: 'Message and collaborate', href: 'https://docs.grok.com/grok-bot/chat-and-collaboration' },
      { label: 'Grok Bot security', href: 'https://docs.grok.com/grok-bot/security' },
      { label: 'X subscription pricing', href: 'https://docs.grok.com/x-subscription/pricing' },
    ],
  },
  {
    slug: 'openclaw',
    pay: 'Free. You pay for the model',
    runs: 'Your own computer',
    group: 'open',
    title: 'Trooper vs OpenClaw',
    description: 'Trooper is built on OpenClaw. This page is about what the company layer adds, and when you do not need it.',
    metaDescription: 'Trooper runs on OpenClaw. See what Trooper adds for a team, what stays the same, and when plain OpenClaw is the better choice.',
    short: 'OpenClaw is a free assistant you run yourself, and it is very good at that. Trooper puts a team around it: roles, a task board, shared memory, approvals and hosting. If you want one personal assistant and enjoy setting things up, use OpenClaw.',
    chooseTrooper: [
      'Several people need to work with the same agents.',
      'You want a board, roles and approvals without building them.',
      'You would rather not run the server yourself.',
    ],
    chooseThem: [
      'You want one personal assistant, for free.',
      'You are happy in a terminal and a config file.',
      'You need every line of code to be open.',
    ],
    rows: rows({
      models: 'Claude, Codex, local models and others, through plugins.',
      where: 'A computer or server you run.',
      off: ['Stops, unless you keep it on a machine that stays on.', 'trooper'],
      agents: 'One assistant by default. You can set up more.',
      work: ['Chats and sessions.', 'trooper'],
      chat: ['More than 20 chat apps.', 'them'],
      team: ['Made for one person first. A shared setup with roles is available.', 'trooper'],
      data: 'On your machine.',
      apps: ['Mac, Windows, Linux, iPhone and Android.', 'them'],
      source: ['All of it, under the MIT license.', 'them'],
      price: ['Free. You pay for the model.', 'them'],
    }),
    difference: [
      'Every Trooper agent runs on OpenClaw, so the skills and plugins you know carry over. We did not write a new engine.',
      'OpenClaw treats one gateway as one circle of trust. That is right for a person. A company also needs to know who asked for what, who approved it, and what the agents learned along the way. That is the part Trooper adds.',
    ],
    sections: [
      { title: 'Setting it up', trooper: 'Start a hosted workspace and invite people. Or install it on your own machine.', them: 'Install it, connect a model and a chat app, then shape it through settings and skills. You are in charge of updates.' },
      { title: 'More than one agent', trooper: 'Start with a team that has roles. They share a board and pass tasks along by name.', them: 'You can run several agents and route chats to them. You design how they work together.' },
      { title: 'Who looks after it', trooper: 'We host and update it, unless you self install.', them: 'You do. The project belongs to the OpenClaw Foundation, a nonprofit with no paid tier.' },
    ],
    faqs: [
      { question: 'Is Trooper a fork of OpenClaw?', answer: 'No. Trooper runs OpenClaw as its engine and adds a workspace on top.' },
      { question: 'Will my OpenClaw skills work in Trooper?', answer: 'Yes. Trooper uses the same skill format and the same community catalog.' },
      { question: 'Should I just use OpenClaw?', answer: 'Yes, if you want one assistant for yourself and like running your own software. It is free and it is excellent.' },
    ],
    sources: [
      { label: 'OpenClaw repository', href: 'https://github.com/openclaw/openclaw' },
      { label: 'OpenClaw license', href: 'https://github.com/openclaw/openclaw/blob/main/LICENSE' },
      { label: 'Multiplayer setup', href: 'https://docs.openclaw.ai/start/multiplayer' },
    ],
  },
  {
    slug: 'hermes',
    pay: 'Free, or from $20 a month hosted',
    runs: 'Your machine or Nous’s cloud',
    group: 'open',
    title: 'Trooper vs Hermes Agent',
    description: 'Hermes is one agent that gets better the longer you use it. Trooper is a team of agents your company shares.',
    metaDescription: 'Trooper vs Hermes Agent by Nous Research: models, hosting, memory, apps and price, side by side, with sources.',
    short: 'Hermes Agent is open source, runs almost anywhere and writes its own skills as it learns. It is a strong pick for one technical person. Trooper is for a group of people who want several agents, one memory and one place to see the work.',
    chooseTrooper: [
      'Several people will give the agents work.',
      'You want separate roles for coding, support and marketing.',
      'You want to watch and approve work on a board.',
    ],
    chooseThem: [
      'You want an MIT-licensed agent you can change.',
      'You want an agent that writes its own skills.',
      'You need Windows, Linux or phone apps now.',
    ],
    rows: rows({
      models: 'Nous Portal, OpenRouter, OpenAI, or your own endpoint.',
      where: ['Your laptop, a server, Docker, SSH, Modal and more, or its hosted version.', 'them'],
      off: 'The hosted version keeps working. A local one stops.',
      agents: ['One main agent that can start short-lived helpers.', 'trooper'],
      work: ['Chats and a terminal.', 'trooper'],
      memory: 'Remembers across sessions and turns what it learns into skills.',
      chat: 'Telegram, Discord, Slack, WhatsApp, Signal and email.',
      team: ['One agent for each person.', 'trooper'],
      data: 'On your machine when you run it yourself.',
      apps: ['Web, Mac, Windows, Linux, iPhone, Android and the terminal.', 'them'],
      source: ['All of it, under the MIT license.', 'them'],
      price: ['Free to run yourself. Hosted plans are $20, $100 and $200 a month.', 'them'],
    }),
    difference: [
      'Hermes grows with one person. It solves something once, saves how, and uses that next time.',
      'Trooper spreads that idea across a company. What the support agent learns about a customer is there when the coding agent fixes their bug, and a person can see both jobs on the same board.',
    ],
    sections: [
      { title: 'Learning', trooper: 'Facts go into one company memory. When something changes, the old version is marked as replaced.', them: 'The agent writes skills from its own experience and improves them as it goes.' },
      { title: 'Hosting', trooper: 'We host a private server for your workspace, or you install it yourself.', them: 'Paid plans include one cloud agent. You can also run it on nearly any machine or sandbox.' },
      { title: 'Everyday use', trooper: 'Chat with a teammate, or with a channel full of them. The board keeps score.', them: 'Talk to the same agent from the web, the desktop, your phone, a chat app or a terminal.' },
    ],
    faqs: [
      { question: 'Is Hermes Agent free?', answer: 'Yes. The software is free under the MIT license, and you pay your model provider. Nous also sells hosted plans from $20 a month.' },
      { question: 'Can Hermes run a team of agents?', answer: 'Partly. It can start helpers for a job, and they go away when the job ends. Trooper agents are permanent teammates with their own roles.' },
      { question: 'Does Trooper have a phone app?', answer: 'Not yet. Until it ships, you can message your agents from WhatsApp, Telegram, iMessage or Slack on your phone.' },
    ],
    sources: [
      { label: 'Hermes Agent site and plans', href: 'https://hermesagent.com/' },
      { label: 'Hermes Agent repository', href: 'https://github.com/NousResearch/hermes-agent' },
    ],
  },
  {
    slug: 'openbot',
    pay: 'Free for personal use',
    runs: 'Your computer, or a hosted server',
    group: 'open',
    title: 'Trooper vs OpenBot',
    description: 'Both let you run a team of agents on the AI plans you already pay for. OpenBot starts on one person’s computer. Trooper starts with a company.',
    metaDescription: 'Trooper vs OpenBot: personal use, teams, licensing, apps and price, compared fairly with sources.',
    short: 'OpenBot is free for personal use and has apps for every platform. For one person at home, that is hard to beat. Trooper is made for a business from the first day, with hosting, shared memory and approvals in one price per person.',
    chooseTrooper: [
      'You will use it at work, with other people.',
      'You want the hosted computer included in the price.',
      'You want agents in WhatsApp, Slack or iMessage.',
    ],
    chooseThem: [
      'You want it for yourself and want it free.',
      'You want everything to run on your own computer.',
      'You need Windows, Linux, iPhone or Android apps now.',
    ],
    rows: rows({
      models: 'The Codex, Claude Code, Gemini, Grok and other plans you already have.',
      where: 'Your computer first. Hosted servers are a paid extra.',
      off: ['Stops, unless you rent a server.', 'trooper'],
      agents: 'Several bots in shared channels that pass work along.',
      approvals: ['Agents start with full access. You can tighten it.', 'trooper'],
      team: 'Supported, with a license for work use.',
      data: 'On your computer by default.',
      apps: ['Mac, Windows, Linux, iPhone and Android.', 'them'],
      source: ['Public, free for noncommercial use only.', 'them'],
      price: ['Free for personal use. Work licenses and hosted servers are billed monthly.', 'them'],
    }),
    difference: [
      'The two overlap more than most products on this list. Both use the plans you already pay for, and both put agents in channels where they can help each other.',
      'The starting point is different. OpenBot is an app on your computer that can grow into a server. Trooper is a shared workspace that your team signs in to, with a server behind it from the start.',
    ],
    sections: [
      { title: 'Using it at work', trooper: 'One price per person covers the workspace and its server.', them: 'Business use needs a license, and a hosted server is a second line on the bill.' },
      { title: 'Always on', trooper: 'The hosted workspace runs whether or not anyone is at their desk.', them: 'Your bots run while your computer does. Rent a server if you want them on all day.' },
      { title: 'Platforms', trooper: 'Web and Mac now. The rest are on the way.', them: 'Apps for all the main desktop and phone platforms today.' },
    ],
    faqs: [
      { question: 'Is OpenBot open source?', answer: 'Not in the usual sense. The code is public under a noncommercial license, so you can read it and use it at home, but business use needs a paid license.' },
      { question: 'Which one is cheaper?', answer: 'OpenBot, for one person at home. For a team, add up its work license and server, then compare that with $25 per person for Trooper.' },
      { question: 'Can both use my Claude or ChatGPT plan?', answer: 'Yes. Both connect to plans you already pay for.' },
    ],
    sources: [
      { label: 'OpenBot repository', href: 'https://github.com/openbot-hub/openbot' },
      { label: 'OpenBot pricing', href: 'https://openbot.run/pricing' },
    ],
  },
  {
    slug: 'claude-cowork',
    pay: 'Included with Claude, from $20 a month',
    runs: 'Anthropic’s cloud',
    group: 'teammates',
    title: 'Trooper vs Claude Cowork',
    description: 'Cowork is one capable agent from the people who make Claude. Trooper runs a team of agents, on Claude and on everything else.',
    metaDescription: 'Trooper vs Claude Cowork: one agent or a team, which models you can use, where your data lives, and what each costs.',
    short: 'If Claude is the only model you use and you mostly work alone, Cowork is included in your plan and works well. Choose Trooper when several people need the same agents, or when you want Claude next to ChatGPT and Gemini.',
    chooseTrooper: [
      'Your team should share agents, memory and a board.',
      'You use more than one AI company.',
      'You want your agents in WhatsApp, Telegram or iMessage.',
    ],
    chooseThem: [
      'You already pay for Claude and work mostly alone.',
      'You make a lot of documents, slides and spreadsheets.',
      'You want Windows and phone apps now.',
    ],
    rows: rows({
      models: ['Claude models only.', 'trooper'],
      where: ['Anthropic’s cloud. Reaches files on your computer through the desktop app.', 'trooper'],
      off: 'Keeps working with your laptop closed.',
      agents: ['One agent that can start helpers for a big job.', 'trooper'],
      work: ['Tasks and projects in your own account.', 'trooper'],
      data: 'With Anthropic. Deleted tasks leave its systems within 30 days. You can opt out of training.',
      apps: ['Web, Mac, Windows, Linux (beta), phones and Chrome.', 'them'],
      price: ['Included with Pro at $20 a month, or $17 if you pay yearly. Max and Ultra give you more.', 'them'],
    }),
    difference: [
      'Cowork is personal. You hand it a job, it works in the cloud, and the result comes back to you.',
      'Trooper is shared. A support agent, a coding agent and a marketing agent work in the same place, and your colleagues can pick up where you left off. Your Claude plan can power any of them.',
    ],
    sections: [
      { title: 'One agent or many', trooper: 'Each agent keeps its role, its tools and its history. You can message one, or a whole channel.', them: 'You talk to Claude. It splits a big job into parts by itself and brings back one answer.' },
      { title: 'Models', trooper: 'Use your Claude plan for some agents and another provider for the rest.', them: 'Always a Claude model, from the ones your plan includes.' },
      { title: 'Regular jobs', trooper: 'Agents run repeat jobs and report to the channel, so everyone sees the result.', them: 'You can schedule tasks. The results are in your account.' },
    ],
    faqs: [
      { question: 'Can I use my Claude plan in Trooper?', answer: 'Yes. Connect the plan you have, and pick which agents use it.' },
      { question: 'Is Claude Cowork free?', answer: 'No. It needs a paid Claude plan. Pro is $20 a month, or $17 a month paid yearly.' },
      { question: 'Can I use both?', answer: 'Yes. Many people will: Cowork for their own documents, and Trooper for work the team shares.' },
    ],
    sources: [
      { label: 'Get started with Claude Cowork', href: 'https://support.claude.com/en/articles/13345190' },
      { label: 'Claude pricing', href: 'https://claude.com/pricing' },
    ],
  },
  {
    slug: 'chatgpt-dots',
    pay: 'Included with Plus, Pro and work plans',
    runs: 'OpenAI’s cloud',
    group: 'teammates',
    title: 'Trooper vs ChatGPT dots',
    description: 'A dot is one assistant that knows you. Trooper is a set of agents that know your company.',
    metaDescription: 'Trooper vs ChatGPT dots: personal or shared, models, memory, chat apps, availability and price. Checked with OpenAI’s help pages.',
    short: 'A dot is included with ChatGPT Plus and Pro, remembers you, and works on its own cloud computer. You get one. Trooper gives a team as many agents as it needs, with a memory you all share and models from any company.',
    chooseTrooper: [
      'You need more than one agent.',
      'The work belongs to a team, not to one person.',
      'You want to use models from outside OpenAI too.',
    ],
    chooseThem: [
      'You want one assistant that knows you well.',
      'You already pay for ChatGPT.',
      'You want it on your phone today.',
    ],
    rows: rows({
      models: ['OpenAI models only.', 'trooper'],
      where: 'Its own cloud computer. Using yours is optional and off by default.',
      off: 'Keeps working in the cloud.',
      agents: ['One personal dot for each member.', 'trooper'],
      memory: ['Shares its memory with ChatGPT. You cannot view or delete single memories.', 'trooper'],
      chat: ['Slack and other connected apps.', 'trooper'],
      team: ['Each person has their own, on Business, Enterprise and Edu plans.', 'trooper'],
      apps: ['Desktop, web on a computer, iPhone and Android.', 'them'],
      price: ['Included with ChatGPT Plus and Pro, and eligible work plans.', 'them'],
    }),
    difference: [
      'A dot is close to you. It watches for things that matter, suggests what to do next, and shares its memory with ChatGPT.',
      'That closeness is also the limit. Your colleague’s dot does not know what yours learned. In Trooper, the company’s memory sits in the middle, and people come and go around it.',
    ],
    sections: [
      { title: 'Whose assistant is it?', trooper: 'The company’s. Agents stay when a person leaves, and so does what they know.', them: 'Yours. One dot per member, tied to that person’s account.' },
      { title: 'Memory', trooper: 'Facts are stored where your team can look at them and correct them.', them: 'Shared with ChatGPT’s own memory. There is no list where you can remove one item.' },
      { title: 'Bigger jobs', trooper: 'Agents split the work on a board and hand pieces to each other.', them: 'A dot can start Work and Codex tasks for you in ChatGPT.' },
    ],
    faqs: [
      { question: 'Can I use my ChatGPT plan in Trooper?', answer: 'Yes. Connect a ChatGPT plan you already pay for, or use an API key.' },
      { question: 'Can I have more than one dot?', answer: 'No. Each member gets one personal dot. In Trooper you can add as many agents as you like.' },
      { question: 'Are dots available in Europe?', answer: 'Yes. OpenAI’s help page lists the EEA, the UK and Switzerland. You need to be 18 or older.' },
    ],
    sources: [
      { label: 'About dots in ChatGPT', href: 'https://help.openai.com/en/articles/20001530' },
      { label: 'Dots for work plans', href: 'https://help.openai.com/en/articles/20001529' },
    ],
  },
  {
    slug: 'muse',
    pay: 'Free to start, then $20 or $100 a month',
    runs: 'Meta’s cloud',
    group: 'teammates',
    title: 'Trooper vs Muse',
    description: 'Muse helps one person with everyday life. Trooper helps a company with its work.',
    metaDescription: 'Trooper vs Muse by Meta: personal or business use, models, data, availability and price, with sources.',
    short: 'Muse is free to try, easy to talk to, and good at errands like bookings and shopping. It is built for one person and runs only on Meta’s model. Trooper is for a team that wants its own agents, its own choice of model, and its own server.',
    chooseTrooper: [
      'You want agents for work, not for errands.',
      'Several people need to share them.',
      'You want to choose the model and where data lives.',
    ],
    chooseThem: [
      'You want a free personal assistant.',
      'You live in WhatsApp and like using your voice.',
      'You want help with shopping, trips and calls.',
    ],
    rows: rows({
      models: ['Muse Spark, Meta’s own model.', 'trooper'],
      where: 'A private Linux computer in Meta’s cloud.',
      off: 'Keeps working in the cloud.',
      agents: ['One personal agent.', 'trooper'],
      approvals: 'Asks before it sends an email or buys something. A second agent checks its traffic.',
      chat: ['WhatsApp, and voice calls.', 'trooper'],
      team: ['For one person, 18 or older.', 'trooper'],
      data: 'With Meta. You can opt out of training, and Meta says it is not shared with its ad systems.',
      apps: ['Phone and desktop apps, in a limited set of countries.', 'them'],
      price: ['Free with a usage limit. Power is $20 and Maximum is $100 a month.', 'them'],
    }),
    difference: [
      'These two solve different problems. Muse books the table. Trooper answers the customer, fixes the bug and writes the post about it.',
      'If you are comparing them for a business, the questions that matter are who can use the agent, what it remembers for the company, and where your files go.',
    ],
    sections: [
      { title: 'What it is good at', trooper: 'Work with several steps and several people: code, support, sales, reports.', them: 'Personal jobs: bookings, shopping, planning and phone calls, with a limit on calls per day.' },
      { title: 'Payments', trooper: 'Set purchases to wait for a person, so nothing is bought without a yes.', them: 'Pays with one-time cards from Link by Stripe, after you agree.' },
      { title: 'Where you can get it', trooper: 'Anywhere you can open a browser.', them: 'Meta is opening it country by country. Check its site for yours.' },
    ],
    faqs: [
      { question: 'Is Muse free?', answer: 'Yes, up to a limit. Paid plans are $20 and $100 a month.' },
      { question: 'Can my team share one Muse?', answer: 'No. It is a personal agent, tied to one adult’s account.' },
      { question: 'Can Trooper work in WhatsApp too?', answer: 'Yes. You can message your agents from WhatsApp, and from Slack, Telegram, Discord, Signal, iMessage and email.' },
    ],
    sources: [
      { label: 'Muse by Meta', href: 'https://ai.meta.com/muse' },
      { label: 'Muse plans and limits', href: 'https://www.meta.com/help/subscriptions/1021145227643680/' },
    ],
  },
  {
    slug: 'manus',
    pay: 'Free credits, then from $20 a month',
    runs: 'Manus’s cloud, or its desktop app',
    group: 'teammates',
    title: 'Trooper vs Manus',
    description: 'You give Manus a job and get a finished thing back. Trooper gives you teammates who stay after the job is done.',
    metaDescription: 'Trooper vs Manus: credits or your own plan, one agent or a team, research, apps and price, side by side.',
    short: 'Manus is very good at one-off jobs: a research report, a slide deck, a small website. You pay with credits. Trooper suits work that never really ends, like support, releases and marketing, and it runs on AI plans you already have.',
    chooseTrooper: [
      'The work repeats every day or every week.',
      'You want to use your Claude or ChatGPT plan, not credits.',
      'Agents should remember your company between jobs.',
    ],
    chooseThem: [
      'You need research on hundreds of items at once.',
      'You want polished slides and websites from one prompt.',
      'You want to start free.',
    ],
    rows: rows({
      models: ['Managed for you. Manus Flex accepts your own API key from some providers.', 'trooper'],
      where: 'Manus’s cloud, or your computer through its desktop app.',
      off: 'Cloud tasks keep going.',
      agents: ['One agent. Wide Research starts hundreds of helpers for one job.', 'them'],
      work: ['A list of tasks, with up to 20 running at once on Pro.', 'trooper'],
      chat: ['Slack and other connected apps.', 'trooper'],
      data: 'With Manus. The Team plan lets you opt out of training.',
      apps: ['Web, Mac, Windows, iPhone and Android.', 'them'],
      price: ['300 free credits a day. Pro and Team start at $20 a month, Team per seat.', 'them'],
    }),
    difference: [
      'Manus thinks in tasks. Each one opens, runs and closes, and you spend credits along the way.',
      'Trooper thinks in teammates. The agent that answered yesterday’s ticket is still there today, and it remembers the customer. The bill follows people, not tasks.',
    ],
    sections: [
      { title: 'Big research', trooper: 'Several agents can share a research job on the board. For a hundred companies at once, Manus is faster.', them: 'Wide Research gives every item its own agent, so the last answer is as careful as the first.' },
      { title: 'Paying for it', trooper: '$25 per person. Model use goes to the plan or key you connect.', them: 'Credits. Pro starts with 4,000 a month, and bigger jobs use more.' },
      { title: 'Keeping the context', trooper: 'Company memory is shared by every agent and every person.', them: 'Projects keep instructions and files together for related tasks.' },
    ],
    faqs: [
      { question: 'Can I bring my own key to Manus?', answer: 'Partly. Manus Flex takes your key for the model. Other Manus services still use credits.' },
      { question: 'Does Trooper use credits?', answer: 'Only if you want it to. You can connect a plan or key you already pay for, or buy Trooper credits.' },
      { question: 'Which is better for a one-time report?', answer: 'Manus, most of the time. It has a free allowance and is built to hand you a finished file.' },
    ],
    sources: [
      { label: 'Manus plans', href: 'https://help.manus.im/en/articles/11711111-what-is-the-current-membership-pricing-for-manus' },
      { label: 'Manus Flex', href: 'https://manus.im/blog/introducing-manus-flex' },
      { label: 'Wide Research', href: 'https://manus.im/docs/features/wide-research' },
      { label: 'Desktop app', href: 'https://manus.im/docs/features/desktop' },
    ],
  },
  {
    slug: 'devin',
    pay: 'Free plan, then from $20 a month',
    runs: 'Devin’s cloud, desktop app or terminal',
    group: 'specialist',
    title: 'Trooper vs Devin',
    description: 'Devin writes software. Trooper covers the software and the work around it.',
    metaDescription: 'Trooper vs Devin: coding depth, other kinds of work, models, team price and hosting. Checked with Devin’s docs.',
    short: 'For a team that only wants code, Devin goes deeper: its own editor, a cloud built for repositories, and a single focus on engineering. Pick Trooper when the bug starts in a support inbox and ends in a customer email, and you want one team to handle all of it.',
    chooseTrooper: [
      'You want coding, support, sales and marketing in one place.',
      'People outside engineering will use it.',
      'You want agents in WhatsApp, Telegram or iMessage.',
    ],
    chooseThem: [
      'You only need software work.',
      'You have big migrations or a long backlog.',
      'You want an agent inside your editor and terminal.',
    ],
    rows: rows({
      models: 'OpenAI, Claude, Gemini and others, plus its own free model. Can use a ChatGPT plan.',
      where: ['Devin’s cloud, your desktop or your terminal.', 'them'],
      off: 'Cloud sessions keep going.',
      agents: 'Many sessions at once, all doing software work.',
      work: ['Sessions, pull requests, and an editor you can take over.', 'them'],
      chat: ['Slack, plus GitHub, GitLab, Bitbucket and Linear. Teams and Jira on Enterprise.', 'trooper'],
      team: ['$80 a month for up to 100 members, with shared paid usage.', 'them'],
      data: 'Used for training by default. Paid plans can turn that off, and Enterprise is never used without consent.',
      price: ['Free plan. Pro is $20, Max $200 and Teams $80 a month, plus usage beyond the plan.', 'them'],
    }),
    difference: [
      'Devin is a specialist. Give it a ticket with a clear finish line, and it plans, codes, tests and opens a pull request.',
      'Trooper is a general team with an engineer in it. The engineer can ship a fix too. The difference is that support can ask for it, marketing can announce it, and nobody has to copy anything between tools.',
    ],
    sections: [
      { title: 'Writing code', trooper: 'A coding agent works in a real terminal and browser, and opens pull requests on GitHub.', them: 'A dedicated editor, terminal and browser for each session, with deep repository tools.' },
      { title: 'Everything else', trooper: 'Support replies, reports, outreach, posts and admin, by agents made for each.', them: 'Not the goal. Devin stays with engineering work.' },
      { title: 'Cost for a team', trooper: 'Ten people cost $250 a month, plus model use on your own plans.', them: 'Ten people cost $80 a month on Teams, plus shared usage as you go.' },
    ],
    faqs: [
      { question: 'Can Trooper replace Devin?', answer: 'Not for every team. If most of your work is large code changes, keep Devin. If code is one part of a bigger job, Trooper covers more of it.' },
      { question: 'Does Devin train on my code?', answer: 'It may, by default. Paid plans can turn off “Allow training” in settings. Enterprise data is not used without written consent.' },
      { question: 'Can both use my ChatGPT plan?', answer: 'Yes. Both let you connect a ChatGPT plan you already pay for.' },
    ],
    sources: [
      { label: 'Devin pricing', href: 'https://devin.ai/pricing' },
      { label: 'Using a ChatGPT plan with Devin', href: 'https://docs.devin.ai/admin/billing/chatgpt' },
      { label: 'Security at Cognition', href: 'https://docs.devin.ai/admin/security' },
      { label: 'Introducing Devin', href: 'https://docs.devin.ai/get-started/devin-intro' },
    ],
  },
  {
    slug: 'paperclip',
    pay: 'Free. You pay for the agents',
    runs: 'A server you run',
    group: 'open',
    title: 'Trooper vs Paperclip',
    description: 'Paperclip is a management layer for agents you already run. Trooper comes with the agents.',
    metaDescription: 'Trooper vs Paperclip: bring your own agents or start with a team, budgets, hosting, memory and price.',
    short: 'Paperclip turns your existing agents into a small company, with an org chart, goals and strict budgets. It is free and you host it. Trooper is ready on day one: the agents, the chat, the memory and the server are already there.',
    chooseTrooper: [
      'You want agents that are ready to work.',
      'Your team would rather chat than manage an org chart.',
      'You do not want to run a server.',
    ],
    chooseThem: [
      'You already run several kinds of agents.',
      'You need hard spending limits for each agent.',
      'You want open-source software you host yourself.',
    ],
    rows: rows({
      models: 'Whatever your agents use.',
      where: 'A server you run. Agents work wherever you set them up.',
      off: ['Depends on your server.', 'trooper'],
      agents: ['Bring your own: OpenClaw, Claude Code, Codex, Cursor, Gemini, Hermes and others.', 'them'],
      work: 'Tasks, goals, reporting lines and a cost dashboard.',
      approvals: ['Review stages, plan approvals and budgets that stop work at a limit.', 'them'],
      chat: ['Not the main way in. You work from the dashboard.', 'trooper'],
      data: 'On your server.',
      apps: 'A web dashboard that also works on phones.',
      source: ['All of it, under the MIT license.', 'them'],
      price: ['Free. A hosted version has a waitlist.', 'them'],
    }),
    difference: [
      'Paperclip puts it well: if OpenClaw is an employee, Paperclip is the company. It does not come with staff.',
      'Trooper hires for you. You start with a few agents, talk to them in a channel, and the board fills in as they work. You give up some control over budgets and structure, and you get going much sooner.',
    ],
    sections: [
      { title: 'Getting started', trooper: 'Open a workspace, connect a plan, and send the first message.', them: 'Install the server, connect each agent, then set the goals, roles and budgets.' },
      { title: 'Controlling cost', trooper: 'Model use shows up on the plan or key you connect.', them: 'Set a budget for a company, an agent or a project. Work pauses when it runs out.' },
      { title: 'Talking to agents', trooper: 'In the app, or from Slack, WhatsApp, iMessage and others.', them: 'Through tasks and comments on the dashboard.' },
    ],
    faqs: [
      { question: 'Is Paperclip free?', answer: 'Yes. It is open source under the MIT license. You pay for the agents and models you connect.' },
      { question: 'Does Paperclip include agents?', answer: 'No. It manages agents you bring, such as OpenClaw, Claude Code or Codex.' },
      { question: 'Do both work with OpenClaw?', answer: 'Yes. Paperclip can manage OpenClaw agents. Trooper’s agents run on OpenClaw already.' },
    ],
    sources: [
      { label: 'Paperclip repository', href: 'https://github.com/paperclipai/paperclip' },
      { label: 'Budgets and costs', href: 'https://docs.paperclip.ing/guides/day-to-day/costs/' },
      { label: 'Approvals', href: 'https://docs.paperclip.ing/guides/day-to-day/approvals/' },
    ],
  },
  {
    slug: 'viktor',
    pay: 'From $50 a month in shared credits',
    runs: 'Viktor’s cloud',
    group: 'teammates',
    title: 'Trooper vs Viktor',
    description: 'Viktor is one AI employee who lives in your chat. Trooper is a team of them, with a workspace of their own.',
    metaDescription: 'Trooper vs Viktor: one AI employee or a team, credits or your own plans, chat apps, security and price.',
    short: 'Viktor joins Slack or Teams and gets to work, with no price per person. That is a good deal for a large team with light needs. Trooper gives you separate agents for separate jobs, a board to follow them, and the freedom to use your own AI plans.',
    chooseTrooper: [
      'You want different agents for code, support and marketing.',
      'You want to use AI plans you already pay for.',
      'You need a place to see all the work, not only a chat.',
    ],
    chooseThem: [
      'Your whole company lives in Slack or Microsoft Teams.',
      'You want one price for everyone.',
      'You need a SOC 2 report today.',
    ],
    rows: rows({
      models: ['Managed for you, and paid with credits.', 'trooper'],
      where: ['Viktor’s cloud.', 'trooper'],
      off: 'Keeps working in the cloud.',
      agents: ['One AI employee for the whole workspace.', 'trooper'],
      work: ['Messages and threads in your chat app.', 'trooper'],
      approvals: 'Sensitive actions wait for approval.',
      chat: ['Slack, Microsoft Teams and email.', 'trooper'],
      team: ['Everyone in the workspace, with no price per seat.', 'them'],
      data: ['Stored in the US by default, with a SOC 2 report. Not used to train foundation models.', 'them'],
      price: 'Free with up to $100 in credits, then $50 to $500 a month. $100 buys 40,000 shared credits.',
    }),
    difference: [
      'With Viktor, everyone talks to the same colleague. It is simple, and it works best when requests are short.',
      'Trooper is closer to a department. Work that takes days has an owner, a card on the board and a history. When you ask who is doing what, there is an answer.',
    ],
    sections: [
      { title: 'What a job costs', trooper: '$25 per person, and model use goes to your own plan or key.', them: 'A quick task takes 100 to 300 credits. A project can take 2,000 to 5,000.' },
      { title: 'Tools', trooper: '1,000+ plugins and 3,000+ skills, and a real browser and terminal.', them: 'A catalog of 9,800+ tools.' },
      { title: 'Security paperwork', trooper: 'Single sign-on and private networking are part of Enterprise. Ask us for details.', them: 'Publishes a SOC 2 report and offers SAML single sign-on.' },
    ],
    faqs: [
      { question: 'Which is cheaper for a big team?', answer: 'Often Viktor, if people only ask for small things. It has no price per person. Heavy use costs more, because every job spends credits.' },
      { question: 'Does Trooper work in Slack?', answer: 'Yes. Message your agents from Slack, and open the workspace when you want the full picture.' },
      { question: 'Does Trooper work in Microsoft Teams?', answer: 'It is not on our list of chat apps today. If your company runs on Teams, Viktor fits better.' },
    ],
    sources: [
      { label: 'Viktor pricing', href: 'https://viktor.com/pricing' },
      { label: 'Viktor security', href: 'https://viktor.com/security' },
    ],
  },
  {
    slug: 'instinct',
    pay: 'Free for now',
    runs: 'Instinct’s cloud',
    group: 'teammates',
    title: 'Trooper vs Instinct',
    description: 'Instinct is one contact in your phone that gets things done. Trooper is a workspace where a team does.',
    metaDescription: 'Trooper vs Instinct: a personal assistant by text, or a team of agents for work. Data, apps and price compared.',
    short: 'Instinct is a pleasure for personal errands. You text it like a friend, it remembers you, and it is free today. It is not made for a company. Trooper is, with shared agents, a task board and control over your data.',
    chooseTrooper: [
      'The work belongs to a business.',
      'You want to see how a job was done.',
      'You want to choose the model and the server.',
    ],
    chooseThem: [
      'You want help with your own life.',
      'You prefer texting and calling to opening an app.',
      'You want something free, with nothing to set up.',
    ],
    rows: rows({
      models: ['Picked for you.', 'trooper'],
      where: ['Instinct’s cloud.', 'trooper'],
      off: 'Keeps working in the cloud.',
      agents: ['One assistant.', 'trooper'],
      work: ['Your message thread.', 'trooper'],
      approvals: 'Checks with you before it buys something.',
      chat: 'Text messages, phone calls, WhatsApp, Telegram and Signal.',
      team: ['For one person.', 'trooper'],
      data: ['May be used for training unless you opt out. Saved passwords and Google Workspace data are left out.', 'trooper'],
      apps: ['iPhone and Android, plus the chat apps you have.', 'them'],
      price: ['Free now. The terms allow fees later, with notice.', 'them'],
    }),
    difference: [
      'Instinct hides everything behind one conversation. For booking a flight, that is exactly right.',
      'A business needs to look behind the conversation. Who asked for this? What did the agent change? Can someone else take over? Trooper keeps those answers on the board.',
    ],
    sections: [
      { title: 'Starting a job', trooper: 'Send a message in the app or your chat app. It becomes a task with an owner.', them: 'Send a text or make a call. That is the whole interface.' },
      { title: 'Payments', trooper: 'Purchases can wait for a person you choose.', them: 'Pays with Link or a card, after checking with you.' },
      { title: 'What happens to your data', trooper: 'It stays on your workspace’s server, or on your own computer.', them: 'You can opt out of training. Deleting an account can take up to 90 days.' },
    ],
    faqs: [
      { question: 'Is Instinct free?', answer: 'Yes, today. Its terms say it can add fees later, with notice.' },
      { question: 'Can I text Trooper as well?', answer: 'Yes. Agents answer in iMessage, WhatsApp, Telegram and Signal. You also get a full workspace.' },
      { question: 'Can my team share Instinct?', answer: 'It is built for one person. There is no shared board or team memory on its site.' },
    ],
    sources: [
      { label: 'Instinct', href: 'https://instinct.com' },
      { label: 'Instinct terms', href: 'https://instinct.com/terms' },
      { label: 'Instinct privacy policy', href: 'https://instinct.com/privacy-policy' },
    ],
  },
];

/** In the order of the short list, which is also the order of the menu and the hub. */
export const COMPARISONS: Comparison[] = COMPARISON_LIST.flatMap((item) =>
  PAGES.filter((page) => page.slug === item.slug).map((page) => ({ ...item, ...page })),
);
