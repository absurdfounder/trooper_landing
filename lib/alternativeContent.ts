import { COMPARISONS, type CompareFaq, type CompareRow, type CompareSection, type CompareSource } from '@/lib/comparisons';

/** One page under /alternatives. The deep head-to-heads in lib/comparisons.ts fill every field. */
export type AlternativePageContent = {
  slug: string;
  competitorName: string;
  missionLabel: string;
  title: string;
  titleAccent?: string;
  description: string;
  short: string;
  chooseTrooper: string[];
  chooseThem?: string[];
  rows: CompareRow[];
  difference: string[];
  sections?: CompareSection[];
  faqs?: CompareFaq[];
  sources?: CompareSource[];
  logo?: { src: string; mono?: boolean };
  meta: { title: string; description: string; canonical: string };
};

type BuildArgs = {
  slug: string;
  competitorName: string;
  description: string;
  short: string;
  difference: string[];
  comparisonRows: { feature: string; trooper: string; competitor: string }[];
  chooseTrooper: string[];
  chooseThem: string[];
};

const meta = (slug: string, title: string, description: string) => ({
  title,
  description,
  canonical: `https://trooper.so/alternatives/${slug}`,
});

function build(args: BuildArgs): AlternativePageContent {
  return {
    slug: args.slug,
    competitorName: args.competitorName,
    missionLabel: 'Comparison',
    title: `Trooper vs ${args.competitorName}`,
    description: args.description,
    short: args.short,
    difference: args.difference,
    chooseTrooper: args.chooseTrooper,
    chooseThem: args.chooseThem,
    rows: args.comparisonRows.map((row) => ({ label: row.feature, trooper: row.trooper, them: row.competitor })),
    meta: meta(args.slug, `Trooper vs ${args.competitorName}: which should you use?`, args.description),
  };
}

const headToHeads = Object.fromEntries(
  COMPARISONS.map((item): [string, AlternativePageContent] => [
    item.slug,
    {
      ...item,
      competitorName: item.name,
      missionLabel: 'Comparison',
      meta: meta(item.slug, `${item.title}: an honest comparison | Trooper`, item.metaDescription),
    },
  ]),
);

const alternatives: Record<string, AlternativePageContent> = {
  ...headToHeads,
  lindy: build({
    slug: 'lindy',
    competitorName: 'Lindy',
    description: 'Lindy is an AI assistant for email, meetings and everyday admin. Trooper gives a company several agents that work on the same board.',
    short: 'Pick Lindy if you want an assistant for your own inbox and calendar. Pick Trooper if support, sales and engineering all have work to hand over.',
    difference: [
      'An assistant helps one person get through their day. A team of agents can take a job from one department to the next.',
      'In Trooper, a customer’s bug report can go from a support agent to a coding agent and back, with everything in one task.',
    ],
    comparisonRows: [
      { feature: 'What it’s for', trooper: 'Any job you can describe, across the company', competitor: 'Email, meetings and app workflows' },
      { feature: 'Who does the work', trooper: 'A team of agents that pass work to each other', competitor: 'Assistants you set up for a task' },
    ],
    chooseTrooper: [
      'More than one department has work to hand over.',
      'You want coding agents and support agents in the same place.',
      'You’d like to use the AI plan you already pay for.',
    ],
    chooseThem: [
      'Your inbox and calendar are the main problem.',
      'You want a personal assistant more than a team workspace.',
    ],
  }),
  'relevance-ai': build({
    slug: 'relevance-ai',
    competitorName: 'Relevance AI',
    description: 'Relevance AI is a platform for building your own agents. Trooper starts you with a working team and a board.',
    short: 'Pick Relevance AI if designing agents is part of the job. Pick Trooper if you’d rather write a task and see it done.',
    difference: [
      'A builder gives you control over how each agent is put together. It also means someone has to do the building.',
      'Trooper has the chat, the board and the memory in place. You give each agent a role and send it work.',
    ],
    comparisonRows: [
      { feature: 'Who does the work', trooper: 'A team of agents that pass work to each other', competitor: 'Agents and agent teams you design' },
      { feature: 'How you start', trooper: 'Write the task in plain English', competitor: 'Build an agent, its tools and its steps' },
    ],
    chooseTrooper: [
      'You want to hand over work this week.',
      'Nobody on the team wants to maintain agent workflows.',
      'You need coding agents too.',
    ],
    chooseThem: [
      'You want to design each agent’s steps in detail.',
      'You’re building agents for others to use.',
    ],
  }),
  gumloop: build({
    slug: 'gumloop',
    competitorName: 'Gumloop',
    description: 'Gumloop lets you build AI automations by connecting steps on a canvas. In Trooper, you describe the job and an agent works out the steps.',
    short: 'Pick Gumloop when the steps are the same every time. Pick Trooper when the job needs judgement along the way.',
    difference: [
      'A flow is easy to check because you drew every step. It needs a change when the job does.',
      'An agent can read an odd email, look something up and ask you a question before it goes on.',
    ],
    comparisonRows: [
      { feature: 'What it’s for', trooper: 'Any job you can describe, across the company', competitor: 'Automations with AI steps' },
      { feature: 'How you start', trooper: 'Write the task in plain English', competitor: 'Connect steps on a visual canvas' },
    ],
    chooseTrooper: [
      'The work is a little different each time.',
      'You don’t want to draw and update flows.',
      'Several agents need to share what they know.',
    ],
    chooseThem: [
      'You want to see and control each step.',
      'The same task runs hundreds of times in the same way.',
    ],
  }),
  clay: build({
    slug: 'clay',
    competitorName: 'Clay',
    description: 'Clay finds and fills in data about sales prospects. Trooper’s agents can research a lead, then do the work that follows.',
    short: 'Pick Clay for building large, detailed prospect lists. Pick Trooper to research accounts, draft the emails and update the CRM, along with the rest of your company’s work.',
    difference: [
      'Clay is built around tables of companies and people, filled from many data sources. That’s hard to beat for big lists.',
      'Trooper doesn’t sell contact data. Its agents use the sources you connect, and the job doesn’t end with the list.',
    ],
    comparisonRows: [
      { feature: 'What it’s for', trooper: 'Any job you can describe, across the company', competitor: 'Prospect data and outbound sales' },
      { feature: 'Who does the work', trooper: 'A team of agents that pass work to each other', competitor: 'Tables with automated steps' },
    ],
    chooseTrooper: [
      'You have the leads and need someone to work on them.',
      'You want the same agents to help support and engineering.',
      'A person should read each email before it goes.',
    ],
    chooseThem: [
      'You need data on thousands of companies.',
      'Your team already works in Clay tables.',
    ],
  }),
  hunter: build({
    slug: 'hunter',
    competitorName: 'Hunter',
    description: 'Hunter finds and checks work email addresses. A Trooper agent can use an address to research the person, draft the email and follow up.',
    short: 'Pick Hunter if a verified address is all you need. Pick Trooper for the research and writing around it. You can use them together.',
    difference: [
      'Hunter has its own email database and checks whether an address works. Trooper doesn’t replace that.',
      'Trooper is useful before and after: who should you write to, what should you say, and who hasn’t replied?',
    ],
    comparisonRows: [
      { feature: 'What it’s for', trooper: 'Any job you can describe, across the company', competitor: 'Finding and checking work emails' },
      { feature: 'Price', trooper: '$25 a person a month after 7 free days, or $149 once to install it yourself. Models are extra', competitor: 'Free plan and paid plans' },
    ],
    chooseTrooper: [
      'You want the email written, not only the address.',
      'Leads need research before you contact them.',
      'Sales is one of several jobs you want to hand over.',
    ],
    chooseThem: [
      'You only need email addresses.',
      'You want to check a large list quickly.',
    ],
  }),
  apollo: build({
    slug: 'apollo',
    competitorName: 'Apollo',
    description: 'Apollo combines a contact database with email sequences and calling. Trooper gives you agents that research, write and keep the CRM up to date.',
    short: 'Pick Apollo if you need contacts and a sales tool in one. Pick Trooper if you have contacts and want help with the work, in sales and elsewhere.',
    difference: [
      'Apollo’s database is the main reason to use it. Trooper doesn’t come with contacts.',
      'Trooper’s agents can work through a list you export, read up on each company and leave drafts for you to approve.',
    ],
    comparisonRows: [
      { feature: 'What it’s for', trooper: 'Any job you can describe, across the company', competitor: 'Finding prospects, email sequences and calls' },
      { feature: 'Who does the work', trooper: 'A team of agents that pass work to each other', competitor: 'Your sales reps, with AI help' },
      { feature: 'How you start', trooper: 'Write the task in plain English', competitor: 'Search the contact database' },
    ],
    chooseTrooper: [
      'You have a list and want each lead researched.',
      'You want help beyond sales.',
      'You’d like to approve emails before they go.',
    ],
    chooseThem: [
      'You need a contact database.',
      'Your reps make calls from the same tool.',
    ],
  }),
  'n8n-ai': build({
    slug: 'n8n-ai',
    competitorName: 'n8n AI',
    description: 'n8n is a workflow tool you can host yourself, with AI steps. In Trooper, you give an agent the job and it chooses the steps.',
    short: 'Pick n8n for reliable workflows that technical people can build and inspect. Pick Trooper for work you’d normally explain to a person.',
    difference: [
      'n8n is very good at moving data between systems on a trigger. You decide what happens at every step.',
      'Trooper suits the jobs around that: reading, writing, coding and deciding what to do when something looks wrong.',
    ],
    comparisonRows: [
      { feature: 'What it’s for', trooper: 'Any job you can describe, across the company', competitor: 'Automating steps between apps' },
      { feature: 'Where it runs', trooper: 'A private server we host, or a machine you own', competitor: 'n8n’s cloud, or your own server' },
      { feature: 'How you start', trooper: 'Write the task in plain English', competitor: 'Build a workflow from connected steps' },
    ],
    chooseTrooper: [
      'The job needs reading, writing or judgement.',
      'People who don’t build workflows need to use it.',
      'You want agents that remember past work.',
    ],
    chooseThem: [
      'You want the same steps to run every time.',
      'You have someone who enjoys building workflows.',
    ],
  }),
  'zapier-agents': build({
    slug: 'zapier-agents',
    competitorName: 'Zapier Agents',
    description: 'Zapier Agents work across the thousands of apps Zapier connects. Trooper’s agents share a board and a memory, and can use a browser, files and code.',
    short: 'Pick Zapier Agents if your work already runs on Zapier. Pick Trooper if you want a team of agents your people can follow and work with.',
    difference: [
      'Zapier’s strength is the number of apps it connects. Trooper connects over 1,000.',
      'Trooper puts more around the work: who has the task, what’s been done, what needs your yes and what the agents have learned.',
    ],
    comparisonRows: [
      { feature: 'What it’s for', trooper: 'Any job you can describe, across the company', competitor: 'Tasks across the apps Zapier connects' },
      { feature: 'Where it runs', trooper: 'A private server we host, or a machine you own', competitor: 'Zapier’s cloud' },
      { feature: 'How you start', trooper: 'Write the task in plain English', competitor: 'Set up an agent and its apps in Zapier' },
    ],
    chooseTrooper: [
      'You want people and agents on one board.',
      'The work includes code, files or websites.',
      'You want to choose the model and where it runs.',
    ],
    chooseThem: [
      'An app you rely on is only on Zapier.',
      'Your team already uses Zapier every day.',
    ],
  }),
  cursor: build({
    slug: 'cursor',
    competitorName: 'Cursor',
    description: 'Cursor is a code editor with AI agents. Trooper gives the rest of the company agents too, and can use the Cursor plan you have.',
    short: 'Keep Cursor for writing code. Add Trooper when support, product and operations also have work for agents. They work together.',
    difference: [
      'A developer lives in the editor. Someone in support or sales doesn’t, and still needs a bug fixed or a report made.',
      'In Trooper, anyone can write the task. A coding agent makes the change and a developer reviews the pull request.',
    ],
    comparisonRows: [
      { feature: 'What it’s for', trooper: 'Any job you can describe, across the company', competitor: 'Writing and changing code' },
      { feature: 'Who does the work', trooper: 'A team of agents that pass work to each other', competitor: 'Coding agents, next to a developer' },
      { feature: 'AI models', trooper: 'Your Claude, ChatGPT, Gemini or Cursor plan, API keys or Trooper credits', competitor: 'The models Cursor offers' },
      { feature: 'Price', trooper: '$25 a person a month after 7 free days, or $149 once to install it yourself. Models are extra', competitor: 'Free plan and paid plans' },
    ],
    chooseTrooper: [
      'People who don’t code need to ask for changes.',
      'You want coding, support and sales agents on one board.',
      'You want to use your Cursor plan for more than your own editor.',
    ],
    chooseThem: [
      'You write code all day and want help as you type.',
      'Only developers need agents.',
    ],
  }),
  'hubspot-ai-agent': build({
    slug: 'hubspot-ai-agent',
    competitorName: 'HubSpot’s AI agents',
    description: 'HubSpot’s AI agents work inside HubSpot. Trooper’s agents can use HubSpot along with your email, chat, code and the web.',
    short: 'Pick HubSpot’s agents if your customer work happens inside HubSpot. Pick Trooper when the job starts or ends somewhere else.',
    difference: [
      'An agent built into HubSpot already knows your contacts and deals, and there’s little to set up.',
      'A Trooper agent can read a deal in HubSpot, check the bug in GitHub and draft the email in Gmail.',
    ],
    comparisonRows: [
      { feature: 'What it’s for', trooper: 'Any job you can describe, across the company', competitor: 'Sales, marketing and support in HubSpot' },
      { feature: 'Where it runs', trooper: 'A private server we host, or a machine you own', competitor: 'HubSpot' },
      { feature: 'Memory', trooper: 'One company memory that every agent reads', competitor: 'Your HubSpot records' },
    ],
    chooseTrooper: [
      'Work crosses HubSpot, email, Slack and GitHub.',
      'Teams outside sales need agents.',
      'You want to choose the AI model.',
    ],
    chooseThem: [
      'Everything you need is in HubSpot.',
      'You don’t want another tool.',
    ],
  }),
  odella: build({
    slug: 'odella',
    competitorName: 'Odella',
    description: 'Odella lets you hire AI employees from a marketplace and pay by the hour. Trooper charges per person and runs on the AI plan you already have.',
    short: 'Pick Odella if you want a ready-made specialist for a few hours. Pick Trooper if you want a team of agents that knows your company.',
    difference: [
      'Odella’s public site lists a price of about $0.30 per working hour, on Odella’s own computers.',
      'With Trooper you can add agents without paying for their hours. You pay $25 a person, plus the AI plan you choose.',
      'Checked against Odella’s public site on 11 Nov 2026.',
    ],
    comparisonRows: [
      { feature: 'Who does the work', trooper: 'A team of agents that pass work to each other', competitor: 'Specialists from a marketplace' },
      { feature: 'Where it runs', trooper: 'A private server we host, or a machine you own', competitor: 'Odella’s computers' },
      { feature: 'Memory', trooper: 'One company memory that every agent reads', competitor: 'Kept for each employee' },
      { feature: 'Approvals', trooper: 'You choose which actions wait for a person', competitor: 'A manager approves sensitive actions' },
      { feature: 'Price', trooper: '$25 a person a month after 7 free days, or $149 once to install it yourself. Models are extra', competitor: 'About $0.30 per working hour' },
    ],
    chooseTrooper: [
      'You already pay for Claude, ChatGPT, Gemini or Cursor.',
      'You want agents to share what they know.',
      'You want the choice to run it on your own machine.',
    ],
    chooseThem: [
      'You want to pay only for hours worked.',
      'A ready-made role fits the job.',
    ],
  }),
  plumo: build({
    slug: 'plumo',
    competitorName: 'Plumo',
    description: 'Plumo is an open-source project with trained AI employees you run on your own machines. Trooper can be hosted for you, and runs on the AI plan you already have.',
    short: 'Pick Plumo if you want open-source software and your own machines. Pick Trooper if you’d rather have the server looked after.',
    difference: [
      'Plumo’s employees come with a role, tools, memory and workflows. You add your own machines for them to work on.',
      'Trooper gives you a hosted workspace with a shared board and memory, or a version to install yourself.',
      'Checked against Plumo’s public site on 11 Nov 2026.',
    ],
    comparisonRows: [
      { feature: 'Who does the work', trooper: 'A team of agents that pass work to each other', competitor: 'Trained employees, each with a role' },
      { feature: 'Where it runs', trooper: 'A private server we host, or a machine you own', competitor: 'Machines you own' },
      { feature: 'How you start', trooper: 'Write the task in plain English', competitor: 'Hire an employee and add your machine' },
      { feature: 'Memory', trooper: 'One company memory that every agent reads', competitor: 'Team memory and private memory' },
      { feature: 'Price', trooper: '$25 a person a month after 7 free days, or $149 once to install it yourself. Models are extra', competitor: 'Open source. The first employee is free' },
    ],
    chooseTrooper: [
      'You don’t want to run the server.',
      'You want to use the AI plan you already pay for.',
      'People and agents should share one board.',
    ],
    chooseThem: [
      'Open source matters most to you.',
      'You want everything on machines you own.',
    ],
  }),
  ema: build({
    slug: 'ema',
    competitorName: 'Ema',
    description: 'Ema is a platform where larger companies design AI employees. Trooper is ready to use, with a price you can see.',
    short: 'Pick Ema for a large company project to design its own AI employees. Pick Trooper to start this week with a small team.',
    difference: [
      'With Ema, a business user describes an employee and Ema builds the workflow behind it. It combines many models.',
      'With Trooper, you give an agent a role, connect your AI plan and send the first task.',
      'Checked against Ema’s public site on 11 Nov 2026.',
    ],
    comparisonRows: [
      { feature: 'AI models', trooper: 'Your Claude, ChatGPT, Gemini or Cursor plan, API keys or Trooper credits', competitor: 'Many models, combined by Ema' },
      { feature: 'How you start', trooper: 'Write the task in plain English', competitor: 'Describe an employee and Ema builds it' },
      { feature: 'Approvals', trooper: 'You choose which actions wait for a person', competitor: 'The employee decides when to involve a person' },
      { feature: 'Price', trooper: '$25 a person a month after 7 free days, or $149 once to install it yourself. Models are extra', competitor: 'Not on the public page' },
    ],
    chooseTrooper: [
      'You want to start without a sales call.',
      'You want to choose the model for each agent.',
      'You want to decide which actions need a yes.',
    ],
    chooseThem: [
      'You’re planning a company-wide project.',
      'You want one supplier to choose the models.',
    ],
  }),
  rakazo: build({
    slug: 'rakazo',
    competitorName: 'Rakazo',
    description: 'Rakazo is an open-source team of bots you host yourself. Trooper adds a shared board and memory, and can be hosted for you.',
    short: 'Pick Rakazo if you want open-source bots on your own machine. Pick Trooper if your team wants a hosted workspace.',
    difference: [
      'With Rakazo, you give each bot a job and message it from Slack or a chat app. It works with many models, including local ones.',
      'Trooper’s agents share one board and one memory, so a teammate can see what’s happening without asking.',
      'Checked against Rakazo’s public site on 11 Nov 2026.',
    ],
    comparisonRows: [
      { feature: 'Who does the work', trooper: 'A team of agents that pass work to each other', competitor: 'A set of bots, each with a job' },
      { feature: 'AI models', trooper: 'Your Claude, ChatGPT, Gemini or Cursor plan, API keys or Trooper credits', competitor: 'The model you choose, including local ones' },
      { feature: 'Where it runs', trooper: 'A private server we host, or a machine you own', competitor: 'Your own machine. The cloud version is in beta' },
      { feature: 'Price', trooper: '$25 a person a month after 7 free days, or $149 once to install it yourself. Models are extra', competitor: 'Open source. No price on the public site' },
    ],
    chooseTrooper: [
      'You want a hosted workspace for the team.',
      'You want people and agents on one board.',
      'You’d like someone else to look after the server.',
    ],
    chooseThem: [
      'You want Apache-2.0 open-source software.',
      'You use local models.',
      'You’re happy to host it yourself.',
    ],
  }),
};

export function getAlternativePage(slug: string): AlternativePageContent | undefined {
  return alternatives[slug];
}

export function allAlternativeSlugs(): string[] {
  return Object.keys(alternatives);
}

/** Shorter pages, without a head-to-head in lib/comparisons.ts. */
export function otherAlternatives(): AlternativePageContent[] {
  return Object.values(alternatives).filter((page) => !(page.slug in headToHeads));
}

export const alternativeHubMeta = {
  title: 'Trooper compared with other AI agents',
  description:
    'Trooper next to Grok Bot, OpenClaw, Hermes, OpenBot, Claude Cowork, ChatGPT dots, Muse, Manus, Devin, Paperclip, Viktor and Instinct. Prices, models and limits, with sources.',
  canonical: 'https://trooper.so/alternatives',
};

/** What ranks for “AI coding IDE” and “free AI coding IDE”. Trooper is the company layer, not an editor. */
export const codingToolComparison = [
  { name: 'Trooper', href: '/', what: 'Company workforce that runs the coding agents you have', pay: 'The model plans you already pay for', free: 'Uses the plan you have' },
  { name: 'Cursor', href: '/alternatives/cursor', what: 'AI coding IDE', pay: 'Free plan and paid plans', free: 'Yes, with a cap' },
  { name: 'Devin Desktop', href: '/alternatives/devin', what: 'AI coding IDE, formerly Windsurf', pay: 'Free plan and paid plans', free: 'Yes, with a cap' },
  { name: 'Claude Code', href: 'https://claude.ai', what: 'Terminal coding agent', pay: 'Included with a paid Claude plan', free: 'The free Claude plan does not include it' },
  { name: 'GitHub Copilot', href: 'https://github.com/features/copilot', what: 'Coding agent in the editor', pay: 'Free allowance and paid plans', free: 'Yes, monthly cap' },
  { name: 'OpenCode', href: 'https://opencode.ai', what: 'Open-source coding agent', pay: 'Free software. Bring a provider', free: 'Yes' },
  { name: 'Cline', href: 'https://cline.bot', what: 'Open-source coding agent for VS Code', pay: 'Free software. You pay the model', free: 'Yes' },
] as const;

export const codingHubMeta = {
  title: 'AI Coding IDE Compared | Trooper',
  description:
    'Cursor, Devin Desktop, Claude Code, Copilot, OpenCode, and Cline, including which ones are free. Trooper runs the agents you already pay for. Checked 11 Nov 2026.',
  canonical: 'https://trooper.so/ai-coding-ide',
};

