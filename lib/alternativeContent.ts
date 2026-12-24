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
  titleAccent?: string;
  description: string;
  overviewParagraphs: string[];
  comparisonRows: { feature: string; trooper: string; competitor: string }[];
  whenToChooseTrooper: string[];
};

const meta = (slug: string, title: string, description: string) => ({
  title,
  description,
  canonical: `https://trooper.so/alternatives/${slug}`,
});

function build(args: BuildArgs): AlternativePageContent {
  const [short, ...difference] = args.overviewParagraphs;
  return {
    slug: args.slug,
    competitorName: args.competitorName,
    missionLabel: 'Comparison',
    title: `Trooper vs ${args.competitorName}`,
    titleAccent: args.titleAccent,
    description: args.description,
    short,
    difference,
    chooseTrooper: args.whenToChooseTrooper,
    rows: args.comparisonRows.map((row) => ({ label: row.feature, trooper: row.trooper, them: row.competitor })),
    meta: meta(args.slug, `${args.competitorName} Alternative | Trooper`, args.description.slice(0, 160)),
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
    titleAccent: 'for teams that need real execution',
    description:
      'Lindy builds AI assistants for workflow automation. Trooper deploys AI employees with full system access, multi-agent teams, and 1,000+ integrations — executing end-to-end tasks on a traced board, not just chat replies.',
    overviewParagraphs: [
      'Lindy focuses on no-code AI assistants that connect to apps and run predefined workflows. Trooper goes further — multiple AI employees with roles, persistent org memory, and OpenClaw runtime access to browsers, terminals, and code.',
      'Where Lindy chains app actions in a single assistant, Trooper splits complex work across specialized agents (coding, sales, ops) that collaborate on one unified task board.',
      'Every Trooper mission is a traced ticket with tool logs, diffs, and approval gates — built for teams that need auditability, not just automation triggers.',
    ],
    comparisonRows: [
      { feature: 'Execution model', trooper: 'Multi-agent workforce with traced tickets', competitor: 'Single-assistant workflow chains' },
      { feature: 'System access', trooper: 'Browser, terminal, GitHub, full OpenClaw', competitor: 'App integrations via connectors' },
      { feature: 'Code & dev work', trooper: 'Claude Code, Codex, PR workflows', competitor: 'Limited or no coding agent support' },
      { feature: 'Memory', trooper: 'Persistent org memory across all agents', competitor: 'Per-assistant context' },
      { feature: 'Approvals', trooper: 'Human command on sensitive actions', competitor: 'Workflow-level triggers' },
      { feature: 'Pricing', trooper: 'BYOA — your model subscriptions', competitor: 'Per-task or seat-based credits' },
    ],
    whenToChooseTrooper: [
      'You need agents that write code, open PRs, and debug CI — not just move data between apps.',
      'Your team wants multiple specialized agents sharing one org memory and task board.',
      'You require full audit trails with tool logs and approval gates on every mission.',
    ],
  }),
  'relevance-ai': build({
    slug: 'relevance-ai',
    competitorName: 'Relevance AI',
    titleAccent: 'with production-grade agent ops',
    description:
      'Relevance AI offers a platform for building and deploying AI agents. Trooper gives you a ready-to-run AI workforce on OpenClaw — with coding harnesses, CRM plugins, and traced execution from day one.',
    overviewParagraphs: [
      'Relevance AI is an agent builder platform — you design chains, tools, and workflows from scratch. Trooper ships with pre-configured agent templates, team structures, and 1,000+ integrations already wired.',
      'Trooper agents run on your private server with OpenClaw — browser control, shell access, and multi-model harnesses (Claude Code, Codex) out of the box.',
      'Skip months of agent architecture. Deploy sales, engineering, and ops units that execute real work on a unified board with human approval gates.',
    ],
    comparisonRows: [
      { feature: 'Time to value', trooper: 'Deploy agent teams in minutes', competitor: 'Build and configure agent chains' },
      { feature: 'Coding agents', trooper: 'Native Claude Code / Codex harness', competitor: 'Custom tool configuration required' },
      { feature: 'Integrations', trooper: '1,000+ Composio + OpenClaw plugins', competitor: 'Custom connector setup' },
      { feature: 'Infrastructure', trooper: 'Managed private VPS per org', competitor: 'Platform-hosted or self-managed' },
      { feature: 'Traceability', trooper: 'Ticket-grade tool logs and diffs', competitor: 'Chain execution logs' },
      { feature: 'Skills ecosystem', trooper: '3,000+ OpenClaw community skills', competitor: 'Build-your-own tool library' },
    ],
    whenToChooseTrooper: [
      'You want a deployed AI workforce today, not a platform to build agents from scratch.',
      'Engineering needs real PR workflows, not custom API wrappers around GitHub.',
      'You value OpenClaw\'s skill ecosystem over building every tool integration yourself.',
    ],
  }),
  gumloop: build({
    slug: 'gumloop',
    competitorName: 'Gumloop',
    titleAccent: 'beyond visual flow builders',
    description:
      'Gumloop offers visual AI workflow automation. Trooper deploys autonomous AI employees that reason through tasks, use real tools, and adapt — not just follow predefined node graphs.',
    overviewParagraphs: [
      'Gumloop connects apps through visual drag-and-drop flows with AI steps. Trooper agents reason through tasks dynamically — choosing tools, handling edge cases, and reporting back with full traces.',
      'When a workflow breaks on unexpected input, flow builders stall. Trooper agents adapt, escalate to humans, and continue on the next mission.',
      'Combine the reliability of traced tickets with the flexibility of LLM reasoning — plus coding agents that actually ship PRs.',
    ],
    comparisonRows: [
      { feature: 'Workflow model', trooper: 'Reasoning agents with tool selection', competitor: 'Visual node-based flows' },
      { feature: 'Edge cases', trooper: 'Agent adapts and escalates to human', competitor: 'Flow breaks on unexpected input' },
      { feature: 'Code execution', trooper: 'Full terminal and GitHub access', competitor: 'Limited code node support' },
      { feature: 'Complexity ceiling', trooper: 'Multi-agent parallel execution', competitor: 'Linear or branching flows' },
      { feature: 'Maintenance', trooper: 'Agents learn org context over time', competitor: 'Manual flow updates per change' },
      { feature: 'Integrations', trooper: '1,000+ plugins via Composio + OpenClaw', competitor: 'Curated app connectors' },
    ],
    whenToChooseTrooper: [
      'Your workflows need judgment calls, not just deterministic app-to-app transfers.',
      'You want one workforce for sales, engineering, and ops — not separate flows per team.',
      'Coding and DevOps work must live on the same board as CRM and email automation.',
    ],
  }),
  clay: build({
    slug: 'clay',
    competitorName: 'Clay',
    titleAccent: 'plus everything else your team does',
    description:
      'Clay excels at sales enrichment and prospecting workflows. Trooper covers enrichment plus the full sales cycle — outreach drafts, CRM updates, follow-ups, and engineering support on one AI workforce.',
    overviewParagraphs: [
      'Clay is purpose-built for data enrichment — pulling firmographics, emails, and signals into spreadsheets. Trooper agents do enrichment and then act on it: draft outreach, update HubSpot, schedule follow-ups.',
      'Stop exporting Clay tables into separate tools. Agents research on LinkedIn, enrich in Sheets, draft in Gmail, and log to CRM — one traced mission.',
      'Beyond sales: the same Trooper unit handles engineering PRs, support triage, and ops runbooks.',
    ],
    comparisonRows: [
      { feature: 'Core focus', trooper: 'Full AI workforce (sales + eng + ops)', competitor: 'Sales enrichment & prospecting' },
      { feature: 'After enrichment', trooper: 'Draft emails, update CRM, follow up', competitor: 'Export to other tools' },
      { feature: 'CRM integration', trooper: 'Native HubSpot agent with write access', competitor: 'Push data to CRM via sync' },
      { feature: 'Engineering', trooper: 'GitHub PRs, CI, code review agents', competitor: 'Not supported' },
      { feature: 'Execution', trooper: 'Autonomous multi-step missions', competitor: 'Table enrichment workflows' },
      { feature: 'Approvals', trooper: 'Human gates before send/write', competitor: 'Automated enrichment runs' },
    ],
    whenToChooseTrooper: [
      'You want enrichment to flow directly into outreach and CRM — not stop at a spreadsheet.',
      'Your team needs sales agents and coding agents on the same platform.',
      'You\'re building an AI workforce, not just a better prospecting table.',
    ],
  }),
  hunter: build({
    slug: 'hunter',
    competitorName: 'Hunter',
    titleAccent: 'from email find to full outreach',
    description:
      'Hunter finds professional email addresses. Trooper agents find emails, research prospects, draft personalized outreach, and update your CRM — the complete lead-gen workflow in one mission.',
    overviewParagraphs: [
      'Hunter solves one step: finding verified email addresses for prospects. Trooper agents handle the full chain — LinkedIn research, email discovery, personalized drafting, CRM logging, and follow-up scheduling.',
      'Stop copying Hunter results into spreadsheets and separate sequencing tools. One agent mission covers research through first touch.',
      'Traced tickets show exactly which sources were used, what was drafted, and what was sent — with approval before every outbound email.',
    ],
    comparisonRows: [
      { feature: 'Scope', trooper: 'Research, email, draft, CRM, follow-up', competitor: 'Email address discovery' },
      { feature: 'Personalization', trooper: 'LLM-drafted emails from research context', competitor: 'No drafting capability' },
      { feature: 'CRM', trooper: 'Native HubSpot read/write', competitor: 'Export contacts externally' },
      { feature: 'Follow-up', trooper: 'Scheduled sequences on cron', competitor: 'Not supported' },
      { feature: 'Traceability', trooper: 'Full mission thread with sources', competitor: 'Search credits and results' },
      { feature: 'Beyond email', trooper: 'Coding, ops, support on same board', competitor: 'Email finding only' },
    ],
    whenToChooseTrooper: [
      'You need the full outreach workflow, not just verified email addresses.',
      'Sales reps should approve drafts before anything sends.',
      'Lead gen is one part of a broader AI workforce you\'re building.',
    ],
  }),
  apollo: build({
    slug: 'apollo',
    competitorName: 'Apollo',
    titleAccent: 'with autonomous execution',
    description:
      'Apollo combines a B2B database with sequencing and dialer tools. Trooper agents use your data sources, draft outreach, update CRM, and execute multi-step sales missions — with AI reasoning, not just sequences.',
    overviewParagraphs: [
      'Apollo provides a large contact database, email sequences, and calling tools in one sales platform. Trooper deploys AI sales operators that reason through each prospect — researching, personalizing, and adapting outreach based on real context.',
      'Bring your own data from Apollo, LinkedIn, or CSVs. Trooper agents enrich, draft, and act — with human approval on every send and CRM write.',
      'Beyond outbound: the same unit handles inbound triage, meeting prep, and post-call CRM updates.',
    ],
    comparisonRows: [
      { feature: 'Data model', trooper: 'BYO data + LinkedIn + CRM context', competitor: 'Built-in B2B database' },
      { feature: 'Outreach', trooper: 'AI-reasoned personalized drafts', competitor: 'Template-based sequences' },
      { feature: 'Calling', trooper: 'Meeting prep and post-call CRM logs', competitor: 'Built-in dialer' },
      { feature: 'CRM', trooper: 'Deep HubSpot agent with pipeline ops', competitor: 'Basic CRM sync' },
      { feature: 'Adaptability', trooper: 'Agent adjusts per prospect context', competitor: 'Fixed sequence steps' },
      { feature: 'Beyond sales', trooper: 'Engineering, ops, support agents too', competitor: 'Sales-focused platform' },
    ],
    whenToChooseTrooper: [
      'You want AI that reasons about each prospect, not blasts template sequences.',
      'Your CRM ops (pipeline reviews, meeting prep) matter as much as outbound.',
      'You\'re building an AI organization, not buying another sales engagement tool.',
    ],
  }),
  'n8n-ai': build({
    slug: 'n8n-ai',
    competitorName: 'n8n AI',
    titleAccent: 'with agents that reason, not just route',
    description:
      'n8n adds AI nodes to its workflow automation platform. Trooper deploys reasoning AI employees with OpenClaw access — handling ambiguity, writing code, and executing multi-step missions beyond fixed node graphs.',
    overviewParagraphs: [
      'n8n AI embeds LLM steps into self-hosted workflow automations — great for deterministic pipelines with an AI assist. Trooper agents reason through entire missions dynamically, selecting tools and adapting to context.',
      'When step 7 of your n8n workflow fails on unexpected data, you debug nodes. Trooper agents handle edge cases, escalate to humans, and continue.',
      'Plus native coding agents, browser control, and 3,000+ OpenClaw skills — beyond what workflow nodes typically cover.',
    ],
    comparisonRows: [
      { feature: 'Architecture', trooper: 'Multi-agent reasoning workforce', competitor: 'Self-hosted workflow + AI nodes' },
      { feature: 'Flexibility', trooper: 'Agents adapt to unexpected inputs', competitor: 'Predefined node connections' },
      { feature: 'Coding', trooper: 'Native GitHub PR and CI agents', competitor: 'Code nodes with limited scope' },
      { feature: 'Setup', trooper: 'Deploy agent teams in minutes', competitor: 'Build and maintain workflow graphs' },
      { feature: 'Skills', trooper: '3,000+ OpenClaw community skills', competitor: 'Custom node development' },
      { feature: 'Approvals', trooper: 'Human command per mission', competitor: 'Workflow error handling' },
    ],
    whenToChooseTrooper: [
      'You need agents that handle ambiguity — not workflows that break on edge cases.',
      'Engineering wants the same platform as ops and sales automation.',
      'You\'d rather deploy agents than maintain growing workflow graphs.',
    ],
  }),
  'zapier-agents': build({
    slug: 'zapier-agents',
    competitorName: 'Zapier Agents',
    titleAccent: 'with real system access',
    description:
      'Zapier Agents automate tasks across 7,000+ app connections. Trooper goes deeper — AI employees with browser control, terminal access, coding harnesses, and reasoning that adapts beyond predefined zaps.',
    overviewParagraphs: [
      'Zapier Agents trigger actions across connected apps with AI-assisted setup. Trooper agents execute full missions — browsing websites, running scripts, opening PRs, and reasoning through multi-step problems.',
      'Zaps break when apps change APIs or data formats shift. Trooper agents adapt, use browser fallbacks, and escalate with full context.',
      '1,000+ Composio integrations plus OpenClaw browser, terminal, and coding tools — broader execution surface than app-to-app triggers.',
    ],
    comparisonRows: [
      { feature: 'Execution depth', trooper: 'Browser, terminal, code, 1,000+ APIs', competitor: 'App-to-app API triggers' },
      { feature: 'Coding', trooper: 'GitHub PRs, CI debugging, patches', competitor: 'No code execution' },
      { feature: 'Adaptability', trooper: 'LLM reasoning with tool selection', competitor: 'Predefined trigger-action pairs' },
      { feature: 'Complex workflows', trooper: 'Multi-agent parallel missions', competitor: 'Multi-step zaps' },
      { feature: 'Memory', trooper: 'Persistent org context', competitor: 'Per-zap context' },
      { feature: 'Approvals', trooper: 'Human command on sensitive ops', competitor: 'Automated zap runs' },
    ],
    whenToChooseTrooper: [
      'Your automations need browser control, code execution, or judgment calls.',
      'Engineering and ops work must live alongside app integrations.',
      'You want an AI workforce, not a better version of if-this-then-that.',
    ],
  }),
  cursor: build({
    slug: 'cursor',
    competitorName: 'Cursor',
    titleAccent: 'for teams, not just solo devs',
    description:
      'Cursor is an AI-native IDE for individual developers. Trooper orchestrates multiple coding agents (Claude Code, Codex, OpenCode) across your team — with PR workflows, org memory, and non-engineering agents on one board.',
    overviewParagraphs: [
      'Cursor embeds AI into your editor for inline completions, chat, and agentic edits — powerful for solo development. Trooper coordinates multiple coding agents across repos and teammates with traced PRs, CI logs, and shared org memory.',
      'Your Cursor subscription stays yours. Trooper routes work to Claude Code, Codex, or any harness — plus sales, ops, and support agents on the same unit.',
      'Senior engineers approve merges. Agents handle parser patches, ETL dedupe, and regression tests in parallel.',
    ],
    comparisonRows: [
      { feature: 'Scope', trooper: 'Full AI workforce (coding + sales + ops)', competitor: 'AI-native code editor' },
      { feature: 'Team model', trooper: 'Multi-agent board with shared memory', competitor: 'Individual developer IDE' },
      { feature: 'PR workflow', trooper: 'Traced PRs, CI, diff review on Canvas', competitor: 'Editor-based commits' },
      { feature: 'Agent variety', trooper: 'Claude Code + Codex + OpenCode + ops', competitor: 'Single IDE agent' },
      { feature: 'Non-code work', trooper: 'CRM, email, browser, support agents', competitor: 'Code-focused only' },
      { feature: 'Approvals', trooper: 'Human merge gates and permission scopes', competitor: 'Developer discretion' },
    ],
    whenToChooseTrooper: [
      'You need coding agents coordinated across a team, not just a better IDE.',
      'Engineering ops (PR review, CI triage) should be traced and auditable.',
      'Your org wants coding agents alongside sales and ops on one platform.',
    ],
  }),
  'hubspot-ai-agent': build({
    slug: 'hubspot-ai-agent',
    competitorName: 'HubSpot AI Agent',
    titleAccent: 'with cross-tool execution',
    description:
      'HubSpot\'s built-in AI agents work within the CRM. Trooper\'s HubSpot agent connects CRM ops to Gmail, LinkedIn, Slack, and coding agents — executing full sales and ops missions, not just in-app suggestions.',
    overviewParagraphs: [
      'HubSpot AI agents assist with content generation, deal insights, and workflow suggestions inside the CRM. Trooper agents operate on HubSpot data and then act across your stack — drafting emails, posting to Slack, updating Sheets, and opening tickets.',
      'Pipeline review in HubSpot becomes a Slack digest, email follow-up, and Notion brief — one traced mission across tools.',
      'Combine HubSpot with LinkedIn research, Gmail outreach, and engineering support on one AI workforce.',
    ],
    comparisonRows: [
      { feature: 'Scope', trooper: 'HubSpot + Gmail + Slack + GitHub + 1,000 more', competitor: 'Within HubSpot CRM' },
      { feature: 'Outreach', trooper: 'Research → draft → send with approval', competitor: 'In-app content suggestions' },
      { feature: 'Engineering', trooper: 'GitHub PRs and support triage too', competitor: 'CRM-only' },
      { feature: 'Execution', trooper: 'Autonomous multi-step missions', competitor: 'AI-assisted CRM actions' },
      { feature: 'Memory', trooper: 'Org-wide context across all tools', competitor: 'HubSpot contact/deal context' },
      { feature: 'Approvals', trooper: 'Human gates before CRM writes and sends', competitor: 'User-initiated AI actions' },
    ],
    whenToChooseTrooper: [
      'CRM work should trigger email, Slack, and research — not stay inside HubSpot.',
      'You want one AI workforce for sales, engineering, and ops.',
      'Full audit trails on CRM writes and outreach matter for your team.',
    ],
  }),
  odella: build({
    slug: 'odella',
    competitorName: 'Odella',
    titleAccent: 'on the plans you already pay for',
    description:
      'Odella hires specialized AI employees by the hour from a marketplace. Trooper runs AI teammates on the Claude, ChatGPT, Gemini, or Cursor plan you already pay for, with one company brain across the work.',
    overviewParagraphs: [
      'Odella sells specialized AI employees from a marketplace. Each one connects to tools, works scheduled hours, and bills from about $0.30 per working hour on Odella’s computers.',
      'Trooper is the workforce for a company that already pays for Claude, ChatGPT, Gemini, or Cursor. The teammates use those plans. The company brain keeps who decides, what happened, and when it is due.',
      'Checked against Odella’s public site on 11 Nov 2026.',
    ],
    comparisonRows: [
      { feature: 'What you hire', trooper: 'A team of AI teammates on one brain', competitor: 'Specialized employees from a marketplace' },
      { feature: 'How you pay', trooper: 'The model plans you already have', competitor: 'About $0.30 per working hour' },
      { feature: 'Where it runs', trooper: 'Your machine', competitor: 'Odella’s secure computer' },
      { feature: 'Memory', trooper: 'Company facts, shared by every client', competitor: 'Per employee, inside Odella' },
      { feature: 'Approvals', trooper: 'A person signs off before sensitive work ships', competitor: 'A manager approves sensitive actions' },
      { feature: 'Tools', trooper: 'The apps already connected to Trooper', competitor: '100+ apps connected inside Odella' },
    ],
    whenToChooseTrooper: [
      'You already pay for Claude, ChatGPT, Gemini, or Cursor and do not want a second hourly bill.',
      'The same facts have to come back in Cursor, Claude, and ChatGPT.',
      'The work should run on your machine.',
    ],
  }),
  plumo: build({
    slug: 'plumo',
    competitorName: 'Plumo',
    titleAccent: 'with a company brain',
    description:
      'Plumo hires pre-trained AI employees that run on machines you own, with n8n-style workflows. Trooper is the company brain those teammates read from, on the model plans you already pay for.',
    overviewParagraphs: [
      'Plumo’s public site offers pre-trained AI employees with a role, tools, memory, and workflows you can run on your own machines. The project is open source.',
      'Trooper keeps the company facts in one brain and lets Cursor, Claude, ChatGPT, Claude Code, and Gemini read them. The teammates use the plans you already pay for.',
      'Checked against Plumo’s public site on 11 Nov 2026.',
    ],
    comparisonRows: [
      { feature: 'Shape', trooper: 'A workforce sharing one company brain', competitor: 'Pre-trained employees with their own agents' },
      { feature: 'Workflows', trooper: 'Loops you approved, with a sign-off', competitor: 'n8n-style workflows' },
      { feature: 'Where it runs', trooper: 'Your machine', competitor: 'Machines you add as workers' },
      { feature: 'Source', trooper: 'Trooper on OpenClaw', competitor: 'Open source, hire one free' },
      { feature: 'Memory', trooper: 'Company facts, with old facts marked superseded', competitor: 'Shared team memory and private memory' },
      { feature: 'Clients', trooper: 'Cursor, Claude, ChatGPT, Claude Code, Gemini', competitor: 'Web, desktop, and mobile apps' },
    ],
    whenToChooseTrooper: [
      'You want every client to read the same company facts.',
      'You want the model bill to stay on the plans you already pay.',
      'The work is a team, not a single hired role.',
    ],
  }),
  ema: build({
    slug: 'ema',
    competitorName: 'Ema',
    titleAccent: 'without building the workforce yourself',
    description:
      'Ema is an enterprise builder for AI employees, aimed at teams who design the agents. Trooper ships the teammates and the company brain, on the model plans you already pay for.',
    overviewParagraphs: [
      'Ema’s public site is an AI employee builder. A business user describes an employee, and Ema turns that into an agentic workflow, with many models combined behind the product.',
      'Trooper is the other shape. The roles are already there. The company brain already holds the facts. The models are the Claude, ChatGPT, Gemini, or Cursor plans the company pays for.',
      'Checked against Ema’s public site on 11 Nov 2026. Ema does not publish a price on that page.',
    ],
    comparisonRows: [
      { feature: 'Starting point', trooper: 'A workforce and a company brain', competitor: 'A builder for AI employees' },
      { feature: 'Who sets it up', trooper: 'Connect the plans you already pay for', competitor: 'A business user designs the employee' },
      { feature: 'Models', trooper: 'Claude, ChatGPT, Gemini, Cursor, or your keys', competitor: 'Many models combined inside Ema' },
      { feature: 'Price', trooper: 'The plans you already pay for', competitor: 'Not published on the builder page' },
      { feature: 'Memory', trooper: 'Company facts every client can read', competitor: 'Workflow context inside Ema' },
      { feature: 'Approvals', trooper: 'A person signs off before work ships', competitor: 'The employee decides when to involve a person' },
    ],
    whenToChooseTrooper: [
      'You want the team running, not a project to design agents.',
      'The facts have to be the same in Cursor, Claude, and ChatGPT.',
      'The model bill should stay on the plans the company already has.',
    ],
  }),
  rakazo: build({
    slug: 'rakazo',
    competitorName: 'Rakazo',
    titleAccent: 'with one company brain',
    description:
      'Rakazo is an open-source, self-hosted team of bots, and the page Google shows first for a Grok Bot alternative. Trooper is the company layer on OpenClaw, on the model plans you already pay for.',
    overviewParagraphs: [
      'Rakazo is Apache-2.0. You give each bot a job, message it from Slack or from a self-hosted chat app, and run it on your machine with your own models, including Claude, ChatGPT, OpenRouter, Grok, and local models. Its cloud is marked beta.',
      'Trooper is the company product on OpenClaw. The teammates share one brain, use the plans you already pay for, and wait for a sign-off before work ships.',
      'Checked against Rakazo’s public site on 11 Nov 2026. That page does not publish a price.',
    ],
    comparisonRows: [
      { feature: 'Shape', trooper: 'AI teammates on one company brain', competitor: 'A roster of bots, each with a job' },
      { feature: 'License', trooper: 'Built on open-source OpenClaw', competitor: 'Apache-2.0' },
      { feature: 'How you pay', trooper: 'The model plans you already pay for', competitor: 'Self-hosted. No price on the public site. Cloud is in beta' },
      { feature: 'Models', trooper: 'Claude, ChatGPT, Gemini, Cursor, or your keys', competitor: 'The model you choose, including local models' },
      { feature: 'Where it runs', trooper: 'Your machine', competitor: 'Your machine' },
      { feature: 'Where you talk to it', trooper: 'The workspace and the clients you already use', competitor: 'Slack, and self-hosted iMessage, WhatsApp, and Telegram' },
    ],
    whenToChooseTrooper: [
      'The bots should share one set of company facts.',
      'You already pay for a model plan and want the work on that plan.',
      'A person should sign off before anything ships.',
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

