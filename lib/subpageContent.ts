import { featureNavItems, teamNavItems } from '@/components/ui/nav-data';
import type { DemoScenarioId } from '@trooper/demo';

export type SubpageBenefit = {
  title: string;
  description: string;
};

export type SubpageContent = {
  slug: string;
  kind: 'feature' | 'team';
  missionLabel: string;
  title: string;
  titleAccent?: string;
  description: string;
  overviewTitle: string;
  overviewParagraphs: string[];
  benefits: SubpageBenefit[];
  demoId: DemoScenarioId;
  meta: {
    title: string;
    description: string;
    canonical: string;
  };
};

const SOCIAL_IMAGE = 'https://dazzling-cat.netlify.app/trooper_social.png';

type BuildArgs = {
  slug: string;
  kind: 'feature' | 'team';
  missionLabel: string;
  title: string;
  titleAccent?: string;
  description: string;
  overviewTitle: string;
  overviewParagraphs: string[];
  benefits: SubpageBenefit[];
  demoId?: DemoScenarioId;
};

const TEAM_DEMO_MAP: Record<string, DemoScenarioId> = {
  marketing: 'marketing',
  sales: 'sales',
  engineering: 'engineering',
  operations: 'operations',
  legal: 'legal',
  lawyers: 'legal',
  coding: 'coding',
  design: 'design',
  'customer-support': 'support',
  finance: 'finance',
  'business-development': 'bd',
  research: 'research',
  security: 'security',
  pr: 'pr',
  growth: 'growth',
};

export const FEATURE_DEMO_MAP: Record<string, DemoScenarioId> = {
  'ai-workforce': 'launch',
  'github-integration': 'coding',
  'task-execution': 'sales',
  'persistent-memory': 'messaging',
  'browser-control': 'launch',
  'system-access': 'engineering',
  'email-automation': 'email',
  inbox: 'email',
  'skills-plugins': 'marketing',
  'multi-agent-collaboration': 'coding',
  'openclaw-powered': 'launch',
  'chat-interfaces': 'slack',
};

function buildPage(args: BuildArgs): SubpageContent {
  const base = args.kind === 'feature' ? 'features' : 'teams';
  const demoId =
    args.demoId ??
    (args.kind === 'team'
      ? TEAM_DEMO_MAP[args.slug] ?? 'launch'
      : FEATURE_DEMO_MAP[args.slug] ?? 'task-execution');
  return {
    ...args,
    demoId,
    meta: {
      title: `${args.title} | Trooper`,
      description: args.description,
      canonical: `https://trooper.so/${base}/${args.slug}`,
    },
  };
}

const genericFeatureBenefits = (topic: string): SubpageBenefit[] => [
  {
    title: 'Hand it over',
    description: `Describe the job in plain English and an agent takes care of ${topic}.`,
  },
  {
    title: 'See each step',
    description: 'Open the task to read what the agent did and which files it changed.',
  },
  {
    title: 'Use your own apps',
    description: 'Connect GitHub, Gmail, Slack and over 1,000 other apps.',
  },
];

const genericTeamBenefits = (team: string): SubpageBenefit[] => [
  {
    title: `Agents for ${team}`,
    description: `Give each one a role, and choose the apps it can use.`,
  },
  {
    title: 'Work that carries on overnight',
    description: 'On a hosted workspace, agents keep going after you log off.',
  },
  {
    title: 'You have the last word',
    description: 'Choose which actions wait for a person.',
  },
];

const featureContent: Record<string, SubpageContent> = {
  'ai-workforce': buildPage({
    slug: 'ai-workforce',
    kind: 'feature',
    missionLabel: 'Feature',
    title: 'An AI team',
    titleAccent: 'with a job for everyone',
    description: 'Set up an agent for coding, one for support and one for growth. They share what they know and pass work to each other.',
    overviewTitle: 'Give each job to the right agent',
    overviewParagraphs: [
      'One assistant doing everything loses track. In Trooper, each agent has a role, its own instructions and the apps it needs.',
      'When Rex finishes the fix, Nova can tell the customers who reported it. You see both steps on the board.',
    ],
    benefits: [
      { title: 'Roles you can name', description: 'Write what each agent is for, and choose which apps it can use.' },
      { title: 'One shared memory', description: 'Tell one agent how you work and the others can use it.' },
      { title: 'Work side by side', description: 'The page, the posts and the support replies can all move at once.' },
    ],
  }),
  'github-integration': buildPage({
    slug: 'github-integration',
    kind: 'feature',
    missionLabel: 'Feature',
    title: 'Hand over a bug',
    titleAccent: 'and get back a pull request',
    description: 'Agents read your repo, make the change, run the tests and open a pull request for you to review.',
    overviewTitle: 'You review the code. The agent does the rest.',
    overviewParagraphs: [
      'Describe the bug or paste the issue. An agent works on its own branch and explains what it changed.',
      'It can also review a teammate’s pull request, sort new issues and look into a failed build.',
    ],
    benefits: [
      { title: 'Your repo, your rules', description: 'Agents work on branches. You choose who can merge.' },
      { title: 'Tests before review', description: 'See which tests ran and what they said before you read the code.' },
      { title: 'Use your coding plan', description: 'Run Claude Code, Codex or Cursor on the plan you already have.' },
    ],
  }),
  'task-execution': buildPage({
    slug: 'task-execution',
    kind: 'feature',
    missionLabel: 'Feature',
    title: 'Write the task once',
    titleAccent: 'and follow it to done',
    description: 'Tell an agent what you need. It works through the steps and leaves the finished work on your board.',
    overviewTitle: 'Every job has an owner and a result',
    overviewParagraphs: [
      'A task shows who has it, what’s been done and what’s left. Open it to see each step and file.',
      'If the agent needs an answer, the task moves to “Needs you” and waits.',
    ],
    benefits: [
      { title: 'Plain English in', description: 'Write it the way you’d ask a colleague.' },
      { title: 'Files stay with the task', description: 'Drafts, links and screenshots are where the work happened.' },
      { title: 'Step in when you like', description: 'Change the brief halfway, or finish it yourself.' },
    ],
  }),
  'persistent-memory': buildPage({
    slug: 'persistent-memory',
    kind: 'feature',
    missionLabel: 'Feature',
    title: 'Explain it once',
    titleAccent: 'and every agent knows',
    description: 'Trooper keeps your decisions, preferences and project history, so the next task starts where the last one ended.',
    overviewTitle: 'Stop repeating yourself',
    overviewParagraphs: [
      'Tell an agent that refunds over $100 need a yes. The rest of the team can use that rule too.',
      'When something changes, tell an agent and the memory is updated.',
    ],
    benefits: [
      { title: 'Decisions and reasons', description: 'Agents can look up what you chose last time and why.' },
      { title: 'One memory for the company', description: 'A new agent can use what the others have learned.' },
      { title: 'Yours to edit', description: 'Read what’s been saved, correct it or remove it.' },
    ],
  }),
  'browser-control': buildPage({
    slug: 'browser-control',
    kind: 'feature',
    missionLabel: 'Feature',
    title: 'Give an agent a browser',
    titleAccent: 'for sites with no integration',
    description: 'Agents open websites, fill in forms and collect information, and you can watch the page as they work.',
    overviewTitle: 'If you can do it in a browser, try handing it over',
    overviewParagraphs: [
      'Checking supplier prices, filling in a portal, copying numbers out of an old admin page. An agent can click through it for you.',
      'You can take control of the page at any point, for example to sign in.',
    ],
    benefits: [
      { title: 'Watch it live', description: 'See the page the agent sees, and take over when you want to.' },
      { title: 'Keep the proof', description: 'Screenshots and sources stay with the task.' },
      { title: 'Runs in the cloud', description: 'On a hosted workspace, it carries on after you close your laptop.' },
    ],
  }),
  'system-access': buildPage({
    slug: 'system-access',
    kind: 'feature',
    missionLabel: 'Feature',
    title: 'Give agents a computer',
    titleAccent: 'with files and a terminal',
    description: 'Agents can run scripts, edit files and check logs on your workspace’s private server or on a machine you own.',
    overviewTitle: 'For the jobs that need more than a chat box',
    overviewParagraphs: [
      'An agent can install what it needs, run a build or convert a folder of files.',
      'Each workspace is separate, and each command is written down in the task.',
    ],
    benefits: [
      { title: 'A private server', description: 'Your company’s workspace isn’t shared with anyone else’s.' },
      { title: 'See every command', description: 'Read what ran and what came back.' },
      { title: 'Or use your own machine', description: 'Install Trooper on a laptop or server you control.' },
    ],
  }),
  'email-automation': buildPage({
    slug: 'email-automation',
    kind: 'feature',
    missionLabel: 'Feature',
    title: 'Answer more email',
    titleAccent: 'without writing every reply',
    description: 'Agents read incoming mail, draft the answer and follow up later. You choose what waits for your yes.',
    overviewTitle: 'Open your inbox to drafts',
    overviewParagraphs: [
      'An agent sorts what came in overnight, looks up the customer and writes a reply you can send or change.',
      'It also works in Slack, Discord and your other chat apps, with the same memory.',
    ],
    benefits: [
      { title: 'Drafts with the facts', description: 'The agent checks earlier messages and open tasks first.' },
      { title: 'Follow-ups that happen', description: 'Ask for a reminder on Thursday and the draft is there on Thursday.' },
      { title: 'You press send', description: 'Keep approval on for customers and turn it off for routine mail.' },
    ],
  }),
  'skills-plugins': buildPage({
    slug: 'skills-plugins',
    kind: 'feature',
    missionLabel: 'Feature',
    title: 'Connect your apps',
    titleAccent: 'and let agents use them',
    description: 'Trooper works with over 1,000 apps, including GitHub, Gmail, HubSpot and Figma, and can learn new skills.',
    overviewTitle: 'Work happens in the tools you already have',
    overviewParagraphs: [
      'Connect an app once and choose which agents can use it.',
      'A skill is a set of instructions for a job. Pick one from the community or write your own.',
    ],
    benefits: [
      { title: 'Over 1,000 apps', description: 'Find yours in the plugin library.' },
      { title: '3,000+ community skills', description: 'Made by people who use OpenClaw, the open-source engine under Trooper.' },
      { title: 'Write your own', description: 'Put your company’s way of doing something into a skill.' },
    ],
  }),
  'multi-agent-collaboration': buildPage({
    slug: 'multi-agent-collaboration',
    kind: 'feature',
    missionLabel: 'Feature',
    title: 'Agents that pass work on',
    titleAccent: 'so you don’t have to',
    description: 'One agent researches, another builds and a third checks. Each picks up where the last one stopped.',
    overviewTitle: 'Stop copying between chat windows',
    overviewParagraphs: [
      'When one agent finishes, the next gets the files, the notes and the reason for the task.',
      'You can follow every handoff on the board, or answer when someone is stuck.',
    ],
    benefits: [
      { title: 'Clear handoffs', description: 'See who has the job and who had it before.' },
      { title: 'Different models together', description: 'Use Claude for one agent and ChatGPT for the next.' },
      { title: 'A second pair of eyes', description: 'Have one agent check another’s work before it reaches you.' },
    ],
  }),
  'openclaw-powered': buildPage({
    slug: 'openclaw-powered',
    kind: 'feature',
    missionLabel: 'Feature',
    title: 'OpenClaw for a company',
    titleAccent: 'with roles, a board and approvals',
    description: 'OpenClaw is a free, open-source agent. Trooper adds what a team needs to use it together.',
    overviewTitle: 'When one person’s agent becomes everyone’s',
    overviewParagraphs: [
      'OpenClaw does the work underneath: memory, skills and tools. Trooper adds agents with roles, a shared board and steps that wait for a yes.',
      'If you’re on your own and like a terminal, OpenClaw by itself may be all you need.',
    ],
    benefits: [
      { title: 'Built for a team', description: 'People share the same agents, tasks and memory.' },
      { title: 'Hosted, if you want', description: 'We run the server, or you install it on your own.' },
      { title: 'Your skills still count', description: 'Trooper uses the same community skills.' },
    ],
  }),
  'chat-interfaces': buildPage({
    slug: 'chat-interfaces',
    kind: 'feature',
    missionLabel: 'Feature',
    title: 'Message your agents',
    titleAccent: 'from the apps you’re already in',
    description: 'Use WhatsApp, Slack, Telegram, Discord, Signal, iMessage or email. The work still lands on your board.',
    overviewTitle: 'No new app to check',
    overviewParagraphs: [
      'Send “chase the Harbor invoice” from your phone. An agent replies in the same chat and starts the task.',
      'Each app has a setup guide on the channels page.',
    ],
    benefits: [
      { title: 'Same agents everywhere', description: 'They remember what you said in Slack when you write from WhatsApp.' },
      { title: 'Voice, text or photo', description: 'Send what’s quickest where the chat app allows it.' },
      { title: 'A record on the board', description: 'Quick messages still turn into tasks you can follow.' },
    ],
  }),
  'inbox': buildPage({
    slug: 'inbox',
    kind: 'feature',
    missionLabel: 'Feature',
    title: 'One inbox',
    titleAccent: 'for every conversation',
    description: 'See email, LinkedIn, WhatsApp, Instagram and X together, with a draft ready and a note of who you’re talking to.',
    overviewTitle: 'Stop checking six apps',
    overviewParagraphs: [
      'Messages from the same person sit together, whichever app they used.',
      'Agents draft the replies and remind you who hasn’t heard back.',
    ],
    benefits: [
      { title: 'Remember everyone', description: 'Past messages, notes and tags stay with the contact.' },
      { title: 'Replies that fit the app', description: 'Short on WhatsApp, longer by email.' },
      { title: 'Newsletters too', description: 'Agents can draft the weekly email and queue it for you.' },
    ],
  }),
};

const legacyFeatureSlugs: Record<string, { title: string; description: string }> = {
  'ai-documentation-agent': { title: 'AI Documentation Agent', description: 'Generate and maintain technical documentation from code and conversations.' },
  'ai-help-center': { title: 'AI Help Center', description: 'Self-service help center powered by your knowledge base and AI agents.' },
  'automated-screenshots-for-docs': { title: 'Automated Screenshots', description: 'Capture UI screenshots automatically for docs and changelogs.' },
  'chrome-extension-for-documentation': { title: 'Chrome Extension', description: 'Document workflows directly from the browser with Trooper agents.' },
  'code-to-docs': { title: 'Code to Docs', description: 'Turn repositories and PRs into living documentation.' },
  'generative-ai-customer-service': { title: 'AI Customer Service', description: 'Autonomous support agents with escalation to humans.' },
  'internal-knowledge-base': { title: 'Internal Knowledge Base', description: 'Company wiki and internal docs agents can read and update.' },
  'multilingual-knowledge-base': { title: 'Multilingual Knowledge Base', description: 'Support customers and teams in multiple languages.' },
  'self-service-help-widget': { title: 'Self-Service Widget', description: 'Embeddable help widget backed by your AI workforce.' },
};

const teamContent: Record<string, SubpageContent> = {
  marketing: buildPage({
    slug: 'marketing', kind: 'team', missionLabel: 'Team', title: 'AI Marketing Team', titleAccent: 'that never sleeps',
    description: 'Deploy an AI marketing unit for content, campaigns, SEO, and analytics.',
    overviewTitle: 'Scale marketing without scaling headcount',
    overviewParagraphs: [
      'AI employees draft content, schedule social, run SEO audits, and report on performance 24/7.',
      'Specialized agents handle copy, ads, email, and analytics while sharing brand memory.',
      'You approve launches; agents do the repetitive execution.',
    ],
    benefits: genericTeamBenefits('marketing'),
  }),
  sales: buildPage({
    slug: 'sales', kind: 'team', missionLabel: 'Team', title: 'AI Sales Team', titleAccent: 'that closes loops',
    description: 'Lead research, outreach, CRM updates, and pipeline hygiene.',
    overviewTitle: 'Pipeline ops on autopilot',
    overviewParagraphs: [
      'Agents research prospects, draft outreach, log CRM notes, and follow up on schedule.',
      'Memory keeps tone and offer context consistent across the team.',
      'You command deal approvals and pricing exceptions.',
    ],
    benefits: genericTeamBenefits('sales'),
  }),
  engineering: buildPage({
    slug: 'engineering', kind: 'team', missionLabel: 'Team', title: 'AI Engineering Team', titleAccent: 'that ships',
    description: 'Code, reviews, issues, and DevOps tasks on your repos.',
    overviewTitle: 'Developers that never context-switch',
    overviewParagraphs: [
      'Agents open PRs, fix issues, update docs, and monitor CI from your GitHub.',
      'Checkout prevents two agents from conflicting on the same task.',
      'Senior engineers stay in command on architecture and merges.',
    ],
    benefits: genericTeamBenefits('engineering'),
  }),
  design: buildPage({
    slug: 'design', kind: 'team', missionLabel: 'Team', title: 'AI Design Team', titleAccent: 'on brand',
    description: 'Mockups, assets, brand checks, and creative iteration.',
    overviewTitle: 'Creative ops at scale',
    overviewParagraphs: [
      'Agents produce variations, resize assets, and document design decisions.',
      'Brand guidelines live in memory so output stays consistent.',
      'Design leads approve before anything goes live.',
    ],
    benefits: genericTeamBenefits('design'),
  }),
  'customer-support': buildPage({
    slug: 'customer-support', kind: 'team', missionLabel: 'Team', title: 'AI Support Team', titleAccent: '24/7',
    description: 'Ticket triage, replies, and escalation with full tracing.',
    overviewTitle: 'Support without the queue',
    overviewParagraphs: [
      'Agents classify tickets, draft replies from your knowledge base, and escalate edge cases.',
      'Every customer thread ties back to a ticket with full audit trail.',
      'Humans handle sensitive cases; agents handle volume.',
    ],
    benefits: genericTeamBenefits('support'),
  }),
  operations: buildPage({
    slug: 'operations', kind: 'team', missionLabel: 'Team', title: 'AI Operations Team', titleAccent: 'always on',
    description: 'Process automation, monitoring, and internal tooling.',
    overviewTitle: 'Ops without busywork',
    overviewParagraphs: [
      'Agents run checklists, update spreadsheets, sync tools, and surface anomalies.',
      'Cron and event-driven routines keep background work moving.',
      'Ops leads set policies; agents enforce them.',
    ],
    benefits: genericTeamBenefits('operations'),
  }),
  finance: buildPage({
    slug: 'finance', kind: 'team', missionLabel: 'Team', title: 'AI Finance Team', titleAccent: 'with accuracy',
    description: 'Reporting, reconciliations, and forecast drafts.',
    overviewTitle: 'Numbers without manual drudgery',
    overviewParagraphs: [
      'Agents pull data, build reports, flag discrepancies, and draft summaries.',
      'Sensitive actions require your approval before execution.',
      'Audit trails satisfy compliance questions.',
    ],
    benefits: genericTeamBenefits('finance'),
  }),
  legal: buildPage({
    slug: 'legal', kind: 'team', missionLabel: 'Team', title: 'AI Legal Team', titleAccent: 'with care',
    description: 'Contract review, compliance checks, and document prep.',
    overviewTitle: 'Legal prep, not legal advice',
    overviewParagraphs: [
      'Agents extract clauses, compare versions, and prep review packets.',
      'Nothing sends externally without human sign-off.',
      'Memory tracks playbooks and jurisdiction notes.',
    ],
    benefits: genericTeamBenefits('legal'),
  }),
  'business-development': buildPage({
    slug: 'business-development', kind: 'team', missionLabel: 'Team', title: 'AI BD Team', titleAccent: 'that scouts',
    description: 'Partnership research, outreach, and pipeline tracking.',
    overviewTitle: 'BD research at scale',
    overviewParagraphs: [
      'Agents map markets, draft partnership briefs, and track conversations.',
      'CRM and email skills keep the pipeline current.',
      'Leaders approve terms and final outreach.',
    ],
    benefits: genericTeamBenefits('business development'),
  }),
  research: buildPage({
    slug: 'research', kind: 'team', missionLabel: 'Team', title: 'AI Research Team', titleAccent: 'continuously',
    description: 'Market research, competitive intel, and synthesis.',
    overviewTitle: 'Intel that compounds',
    overviewParagraphs: [
      'Agents gather sources, summarize findings, and update living briefs.',
      'Research ties to project goals so output stays relevant.',
      'Analysts validate conclusions before distribution.',
    ],
    benefits: genericTeamBenefits('research'),
  }),
  security: buildPage({
    slug: 'security', kind: 'team', missionLabel: 'Team', title: 'AI Security Team', titleAccent: 'around the clock',
    description: 'Audits, monitoring, and security checklist execution.',
    overviewTitle: 'Security ops assistance',
    overviewParagraphs: [
      'Agents run configured checks, summarize logs, and track remediation tickets.',
      'No autonomous changes to production without approval.',
      'Security leads define playbooks agents follow.',
    ],
    benefits: genericTeamBenefits('security'),
  }),
  pr: buildPage({
    slug: 'pr', kind: 'team', missionLabel: 'Team', title: 'AI PR Team', titleAccent: 'on message',
    description: 'Press drafts, media lists, and announcement prep.',
    overviewTitle: 'Comms prep faster',
    overviewParagraphs: [
      'Agents draft releases, track coverage, and maintain media contact sheets.',
      'Brand voice stays in organizational memory.',
      'Comms leads approve all external messaging.',
    ],
    benefits: genericTeamBenefits('PR'),
  }),
  growth: buildPage({
    slug: 'growth', kind: 'team', missionLabel: 'Team', title: 'AI Growth Team', titleAccent: 'with data',
    description: 'Experiments, funnel analysis, and retention plays.',
    overviewTitle: 'Growth loops automated',
    overviewParagraphs: [
      'Agents propose experiments, instrument metrics, and report weekly.',
      'Work connects to company goals for prioritization.',
      'Growth leads approve experiments and spend.',
    ],
    benefits: genericTeamBenefits('growth'),
  }),
};

for (const item of featureNavItems) {
  // Nav items that are not feature pages must not become /features/* duplicates.
  if (!item.href.startsWith('/features/')) continue;
  const slug = item.href.slice('/features/'.length);
  if (!/^[a-z0-9-]+$/.test(slug)) continue;
  if (!featureContent[slug]) {
    featureContent[slug] = buildPage({
      slug,
      kind: 'feature',
      missionLabel: 'Feature',
      title: item.title,
      titleAccent: 'with Trooper',
      description: item.description ?? `Learn how Trooper handles ${item.title.toLowerCase()}.`,
      overviewTitle: `How ${item.title} works`,
      overviewParagraphs: [
        item.description ?? '',
        'Give the job to an agent and follow it on your board.',
      ].filter(Boolean),
      benefits: genericFeatureBenefits(item.title.toLowerCase()),
    });
  }
}

for (const item of teamNavItems) {
  // Industries lives at /industries. Treating that href as a team slug
  // published /teams/%2Findustries, which 404s.
  if (!item.href.startsWith('/teams/')) continue;
  const slug = item.href.slice('/teams/'.length);
  if (!/^[a-z0-9-]+$/.test(slug)) continue;
  if (!teamContent[slug]) {
    teamContent[slug] = buildPage({
      slug,
      kind: 'team',
      missionLabel: 'Team',
      title: `AI ${item.title} Team`,
      titleAccent: 'with Trooper',
      description: item.description ?? `AI ${item.title} unit for your company.`,
      overviewTitle: `Why an AI ${item.title} unit`,
      overviewParagraphs: [
        item.description ?? '',
        'Specialized agents share memory and report through the same ticket system.',
        'You stay in command on approvals, budget, and external actions.',
      ].filter(Boolean),
      benefits: genericTeamBenefits(item.title.toLowerCase()),
    });
  }
}

for (const [slug, meta] of Object.entries(legacyFeatureSlugs)) {
  if (!featureContent[slug]) {
    featureContent[slug] = buildPage({
      slug,
      kind: 'feature',
      missionLabel: 'Feature',
      title: meta.title,
      titleAccent: 'with Trooper',
      description: meta.description,
      overviewTitle: `What you can hand over`,
      overviewParagraphs: [
        meta.description,
        'Give the job to an agent and follow it on your board.',
      ],
      benefits: genericFeatureBenefits(meta.title.toLowerCase()),
    });
  }
}

export const featurePages = featureContent;
export const teamPages = teamContent;

export function getFeaturePage(slug: string): SubpageContent | undefined {
  return featurePages[slug];
}

export function getTeamPage(slug: string): SubpageContent | undefined {
  return teamPages[slug];
}

export function allFeatureSlugs(): string[] {
  return Object.keys(featurePages);
}

export function allTeamSlugs(): string[] {
  return Object.keys(teamPages);
}

export const subpageSocialImage = SOCIAL_IMAGE;
