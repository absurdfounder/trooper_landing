import type { SubpageBenefit } from '@/lib/subpageContent';
import { getFeaturePage, FEATURE_DEMO_MAP, allFeatureSlugs } from '@/lib/subpageContent';
import type { DemoScenarioId } from '@trooper/demo';
import type { MarketingFeatureSection } from '@/lib/marketingFeatures';
import type { PlaybookWorkflowContent } from '@/lib/playbookWorkflow';
import { canvasFeatureSection, marketingCanvasFeatureSection } from '@/lib/marketingFeatures';
import { getFeaturePlaybook } from '@/lib/playbookWorkflowContent';
import { bumpFeatureSectionNumbers, getSubpageSectionOffset } from '@/lib/subpageSections';

const SOCIAL_IMAGE = 'https://dazzling-cat.netlify.app/trooper_social.png';

export type FeaturePageContent = {
  slug: string;
  missionLabel: string;
  title: string;
  titleAccent?: string;
  description: string;
  overviewTitle: string;
  overviewParagraphs: string[];
  benefits: SubpageBenefit[];
  demoId: DemoScenarioId;
  playbookWorkflow?: PlaybookWorkflowContent;
  featureSections: MarketingFeatureSection[];
  meta: {
    title: string;
    description: string;
    canonical: string;
  };
};

const FEATURE_SECTIONS: Record<string, MarketingFeatureSection[]> = {
  'ai-workforce': [
    {
      eyebrow: 'Teams',
      eyebrowNumber: '03',
      ask: 'Spin up a team for this launch',
      reply: 'on it, agents coordinating in parallel',
      window: 'Workforce: Launch',
      title: 'Several agents,',
      titleHighlight: 'one launch',
      intro:
        'Press, product and social each have an owner, and you can see how far along they are.',
      visual: 'launch-ops',
    },
    {
      eyebrow: 'Memory',
      eyebrowNumber: '04',
      ask: 'Remember our brand and past campaigns',
      reply: 'org context loaded',
      window: 'Workforce: Memory',
      title: 'Brief them once,',
      titleHighlight: 'use it every time',
      intro:
        'Your brand voice and past campaigns are there when the next job starts.',
      visual: 'messaging-routing',
    },
    {
      eyebrow: 'Channels',
      eyebrowNumber: '05',
      ask: 'Keep this Slack thread on the ticket',
      reply: 'linked, context preserved',
      window: 'Workforce: Channels',
      title: 'Ask in Slack,',
      titleHighlight: 'follow it on the board',
      intro:
        'The conversation stays with the task, so nobody has to search for it later.',
      visual: 'slack-routing',
    },
    canvasFeatureSection('06'),
  ],
  'github-integration': [
    {
      eyebrow: 'Ship',
      eyebrowNumber: '03',
      ask: 'Open the PR and run CI',
      reply: 'commits and tests on the ticket',
      window: 'GitHub: Ship',
      title: 'From an issue',
      titleHighlight: 'to a pull request',
      intro:
        'The agent makes the change, runs the tests and links the pull request to the task.',
      visual: 'coding-harness',
    },
    {
      eyebrow: 'Review',
      eyebrowNumber: '04',
      ask: 'Show diffs and CI together',
      reply: 'review pack ready',
      window: 'GitHub: Review',
      title: 'See the change',
      titleHighlight: 'before you merge',
      intro:
        'The code, the test results and a short summary are in one place.',
      visual: 'coding-board',
    },
    {
      eyebrow: 'Incidents',
      eyebrowNumber: '05',
      ask: 'Roll back the failed deploy',
      reply: 'triaging, logs on the thread',
      window: 'GitHub: Incident',
      title: 'When a deploy fails,',
      titleHighlight: 'see what happened',
      intro:
        'An agent reads the logs and lists what it tried, so you can decide on the fix.',
      visual: 'engineering-incident',
    },
    {
      eyebrow: 'On demand',
      eyebrowNumber: '06',
      ask: 'Open a browser and wake Studio-Mac for this PR',
      reply: 'browser live, desktop seat attached',
      window: 'GitHub: Runtimes',
      title: 'Check it on a real screen',
      titleHighlight: 'before you ship',
      intro:
        'An agent can open the page in a browser or run the app on one of your Macs.',
      visual: 'coding-runtime',
    },
  ],
  'task-execution': [
    {
      eyebrow: 'Execution',
      eyebrowNumber: '03',
      ask: 'Run this ticket end to end',
      reply: 'subtasks moving, I will report back',
      window: 'Tasks: Execution',
      title: 'Watch the steps',
      titleHighlight: 'as they happen',
      intro:
        'You can see where a long job has got to without asking for an update.',
      visual: 'sales-pipeline',
    },
    {
      eyebrow: 'Inbox',
      eyebrowNumber: '04',
      ask: 'Turn this email into a mission',
      reply: 'parsed, draft held for approval',
      window: 'Tasks: Inbox',
      title: 'Turn an email',
      titleHighlight: 'into a task',
      intro:
        'An agent reads the request, does the research and drafts the reply for you to check.',
      visual: 'email-routing',
    },
    {
      eyebrow: 'Routines',
      eyebrowNumber: '05',
      ask: 'Run the recurring checklist',
      reply: 'on schedule, logging each step',
      window: 'Tasks: Routines',
      title: 'Set it to repeat',
      titleHighlight: 'and stop remembering it',
      intro:
        'Weekly reports and Monday checklists start on time and keep a record of each run.',
      visual: 'ops-runbook',
    },
    canvasFeatureSection('06'),
  ],
  'persistent-memory': [
    {
      eyebrow: 'Memory',
      eyebrowNumber: '03',
      ask: 'What did we decide last time?',
      reply: 'pulling prior decisions',
      window: 'Memory: Persistent',
      title: 'Ask what you decided',
      titleHighlight: 'last month',
      intro:
        'An agent finds the decision and the task it came from.',
      visual: 'messaging-routing',
    },
    {
      eyebrow: 'Slack',
      eyebrowNumber: '04',
      ask: 'Attach this Slack history to the ticket',
      reply: 'decisions and handoffs linked',
      window: 'Memory: Slack',
      title: 'Keep the Slack thread',
      titleHighlight: 'with the work',
      intro:
        'The conversation is linked to the task, so the reasons are easy to find.',
      visual: 'slack-routing',
    },
    {
      eyebrow: 'Email',
      eyebrowNumber: '05',
      ask: 'Load prior email context for this follow-up',
      reply: 'thread history attached',
      window: 'Memory: Email',
      title: 'Follow up an email',
      titleHighlight: 'with the full story',
      intro:
        'The agent reads the earlier messages before it drafts the next one.',
      visual: 'email-routing',
    },
    canvasFeatureSection('06'),
  ],
  'browser-control': [
    {
      eyebrow: 'Browser',
      eyebrowNumber: '03',
      ask: 'Open the site and capture what you see',
      reply: 'browser session live',
      window: 'Browser: Control',
      title: 'See the page',
      titleHighlight: 'the agent is reading',
      intro:
        'Prices and claims come from the live site, with a screenshot next to them.',
      visual: 'browser-serp',
    },
    {
      eyebrow: 'Research',
      eyebrowNumber: '04',
      ask: 'Turn these pages into a comparison',
      reply: 'matrix and notes synthesizing',
      window: 'Browser: Research',
      title: 'Turn ten tabs',
      titleHighlight: 'into one table',
      intro:
        'The agent reads each page and puts the answers side by side.',
      visual: 'research-intel',
    },
    {
      eyebrow: 'Archive',
      eyebrowNumber: '05',
      ask: 'Save competitor landing and pricing pages',
      reply: 'captures cited for review',
      window: 'Browser: Archive',
      title: 'Know when a rival',
      titleHighlight: 'changes their price',
      intro:
        'Save their pricing page each week and see what’s different.',
      visual: 'launch-ops',
    },
    {
      eyebrow: 'On demand',
      eyebrowNumber: '06',
      ask: 'Keep the browser session on this ticket',
      reply: 'session live, snapshots attached',
      window: 'Browser: On demand',
      title: 'Pick up the session',
      titleHighlight: 'where it stopped',
      intro:
        'The browser stays with the task, so you don’t start again.',
      visual: 'browser-serp',
    },
  ],
  'system-access': [
    {
      eyebrow: 'Runtime',
      eyebrowNumber: '03',
      ask: 'Check the deploy on our VPS',
      reply: 'shell and logs on the ticket',
      window: 'System: Runtime',
      title: 'Find out why',
      titleHighlight: 'the deploy failed',
      intro:
        'The agent reads the logs, tries the fix you approve and checks that it worked.',
      visual: 'engineering-incident',
    },
    {
      eyebrow: 'Health',
      eyebrowNumber: '04',
      ask: 'Run the nightly health checks',
      reply: 'backups and disk checks logging',
      window: 'System: Health',
      title: 'Check the backups',
      titleHighlight: 'before you need them',
      intro:
        'Set backup and disk checks to run every night and hear about the ones that fail.',
      visual: 'ops-runbook',
    },
    {
      eyebrow: 'Audit',
      eyebrowNumber: '05',
      ask: 'Patrol production logs',
      reply: 'findings queued by severity',
      window: 'System: Audit',
      title: 'Read the logs,',
      titleHighlight: 'skip the noise',
      intro:
        'Get the few errors worth your time, with the most serious first.',
      visual: 'security-audit',
    },
    canvasFeatureSection('06'),
  ],
  'email-automation': [
    {
      eyebrow: 'Inbox',
      eyebrowNumber: '03',
      ask: 'Turn this RFP into a ticket',
      reply: 'parsed, research and draft queued',
      window: 'Email: Inbox',
      title: 'A request comes in,',
      titleHighlight: 'a task comes out',
      intro:
        'The agent pulls out what’s being asked and starts the research.',
      visual: 'email-routing',
    },
    {
      eyebrow: 'Pipeline',
      eyebrowNumber: '04',
      ask: 'Qualify this inbound for outreach',
      reply: 'CRM and draft ready for review',
      window: 'Email: Pipeline',
      title: 'Know who’s writing',
      titleHighlight: 'before you reply',
      intro:
        'Company, past deals and open tickets are next to the draft.',
      visual: 'sales-pipeline',
    },
    {
      eyebrow: 'Approval',
      eyebrowNumber: '05',
      ask: 'Hold the reply until I approve',
      reply: 'draft gated, nothing sent',
      window: 'Email: Approval',
      title: 'Read it first,',
      titleHighlight: 'then send it',
      intro:
        'Replies wait for you, and nothing you’ve held goes out early.',
      visual: 'email-routing',
    },
    canvasFeatureSection('06'),
  ],
  'skills-plugins': [
    {
      eyebrow: 'Integrations',
      eyebrowNumber: '03',
      ask: 'Use Figma, Sheets, and Gmail on this campaign',
      reply: 'skills connected, working across tools',
      window: 'Skills: Integrations',
      title: 'Use Figma, Sheets and Gmail',
      titleHighlight: 'in one task',
      intro:
        'The agent takes the design, updates the numbers and drafts the email.',
      visual: 'marketing-harness',
    },
    {
      eyebrow: 'Design',
      eyebrowNumber: '04',
      ask: 'Export the Figma frames',
      reply: 'assets packing for review',
      window: 'Skills: Design',
      title: 'Export the designs',
      titleHighlight: 'without the back and forth',
      intro:
        'Ask for the frames you need and check them in the task.',
      visual: 'design-pipeline',
    },
    {
      eyebrow: 'Support',
      eyebrowNumber: '05',
      ask: 'Triage tickets with our help desk tools',
      reply: 'lookup and draft ready',
      window: 'Skills: Support',
      title: 'Look up the order,',
      titleHighlight: 'draft the reply',
      intro:
        'Support agents can use your help desk and leave the answer for you to send.',
      visual: 'support-queue',
    },
    marketingCanvasFeatureSection('06'),
  ],
  'multi-agent-collaboration': [
    {
      eyebrow: 'Parallel',
      eyebrowNumber: '03',
      ask: 'Run Claude Code and Codex together',
      reply: 'both agents working in parallel',
      window: 'Agents: Parallel',
      title: 'Run Claude Code and Codex',
      titleHighlight: 'on the same project',
      intro:
        'Give each a part of the work and see both on one board.',
      visual: 'coding-harness',
    },
    {
      eyebrow: 'Handoff',
      eyebrowNumber: '04',
      ask: 'Put the diffs and PR where we can all see them',
      reply: 'review pack ready',
      window: 'Agents: Handoff',
      title: 'Pass on the work',
      titleHighlight: 'and the reasons',
      intro:
        'The next agent, or person, gets the changes, the logs and a short summary.',
      visual: 'coding-canvas',
    },
    {
      eyebrow: 'Launch',
      eyebrowNumber: '05',
      ask: 'Run press, social, and product in parallel',
      reply: 'subtasks coordinated',
      window: 'Agents: Launch',
      title: 'Launch in a day',
      titleHighlight: 'with everyone moving',
      intro:
        'Press, social and product work at the same time, each with an owner.',
      visual: 'launch-ops',
    },
    {
      eyebrow: 'On demand',
      eyebrowNumber: '06',
      ask: 'Attach browser and desktop to this mission',
      reply: 'browser live, Studio-Mac seat attached',
      window: 'Agents: Runtimes',
      title: 'Share a browser',
      titleHighlight: 'and a desktop',
      intro:
        'Agents on the same task can use the same page or computer.',
      visual: 'coding-runtime',
    },
  ],
  'openclaw-powered': [
    {
      eyebrow: 'Runtime',
      eyebrowNumber: '03',
      ask: 'Run this on our private server',
      reply: 'private runtime up, full trail',
      window: 'OpenClaw: Runtime',
      title: 'Your own server,',
      titleHighlight: 'looked after',
      intro:
        'Each company gets a private workspace, and we keep it running.',
      visual: 'launch-ops',
    },
    {
      eyebrow: 'Shell',
      eyebrowNumber: '04',
      ask: 'Shell the VPS for this incident',
      reply: 'commands and rollback verifying',
      window: 'OpenClaw: Shell',
      title: 'Use the terminal',
      titleHighlight: 'when a job needs it',
      intro:
        'Commands and their results stay with the task.',
      visual: 'engineering-incident',
    },
    {
      eyebrow: 'Cron',
      eyebrowNumber: '05',
      ask: 'Keep org routines on schedule',
      reply: 'cron live, trails kept',
      window: 'OpenClaw: Cron',
      title: 'Schedule the routine',
      titleHighlight: 'and check it later',
      intro:
        'Every run leaves a record you can read.',
      visual: 'ops-runbook',
    },
    canvasFeatureSection('06'),
  ],
  'chat-interfaces': [
    {
      eyebrow: 'Slack',
      eyebrowNumber: '03',
      ask: 'Turn this Slack thread into a ticket',
      reply: 'routed, context preserved',
      window: 'Chat: Slack',
      title: 'Turn a Slack message',
      titleHighlight: 'into a task',
      intro:
        'Mention an agent and the thread goes with the work.',
      visual: 'slack-routing',
    },
    {
      eyebrow: 'WhatsApp',
      eyebrowNumber: '04',
      ask: 'Take this WhatsApp and open a mission',
      reply: 'field ticket opened',
      window: 'Chat: WhatsApp',
      title: 'Send it from WhatsApp,',
      titleHighlight: 'see it on your desk',
      intro:
        'The job you started on the train is on the board when you sit down.',
      visual: 'whatsapp-routing',
    },
    {
      eyebrow: 'Memory',
      eyebrowNumber: '05',
      ask: 'Load context from prior channels',
      reply: 'prior handoffs on the ticket',
      window: 'Chat: Memory',
      title: 'Switch apps',
      titleHighlight: 'without starting again',
      intro:
        'Your agents have the earlier conversation.',
      visual: 'messaging-routing',
    },
    canvasFeatureSection('06'),
  ],
  inbox: [
    {
      eyebrow: 'Unified',
      eyebrowNumber: '03',
      ask: 'Show me every conversation in one place',
      reply: 'inbox synced, LinkedIn to WhatsApp',
      window: 'Inbox: All channels',
      title: 'Every message',
      titleHighlight: 'in one place',
      intro:
        'LinkedIn, Gmail, WhatsApp, Instagram and X, sorted and tagged.',
      visual: 'inbox-unified',
    },
    {
      eyebrow: 'Compose',
      eyebrowNumber: '04',
      ask: 'Draft this week’s digest for customers',
      reply: 'draft ready, waiting on schedule',
      window: 'Inbox: Compose',
      title: 'A draft is waiting',
      titleHighlight: 'when you open it',
      intro:
        'Change it, send it or ask for another version.',
      visual: 'inbox-compose',
    },
    {
      eyebrow: 'Campaigns',
      eyebrowNumber: '05',
      ask: 'Turn the new post into a newsletter',
      reply: 'queued for Friday morning',
      window: 'Inbox: Campaign',
      title: 'Publish a post,',
      titleHighlight: 'get the newsletter',
      intro:
        'An agent turns it into an email and queues it for the day you choose.',
      visual: 'inbox-campaign',
    },
    {
      eyebrow: 'Automations',
      eyebrowNumber: '06',
      ask: 'Keep the welcome series running',
      reply: 'automation live, no follow-ups slip',
      window: 'Inbox: Automations',
      title: 'Welcome new customers',
      titleHighlight: 'every time',
      intro:
        'Set the messages once and the follow-ups go out on schedule.',
      visual: 'inbox-automations',
    },
  ],
};

type FeaturePageExtras = Record<string, never>;

const FEATURE_EXTRAS: Partial<Record<string, FeaturePageExtras>> = {};

const DEFAULT_FEATURE_SECTIONS: MarketingFeatureSection[] = [
  {
    eyebrow: 'Execution',
    eyebrowNumber: '03',
    ask: 'Run this ticket end to end',
    reply: 'on it, I will report back',
    window: 'Work: Execution',
    title: 'Watch the steps',
    titleHighlight: 'as they happen',
    intro:
      'You can see where a long job has got to without asking for an update.',
    visual: 'sales-pipeline',
  },
  {
    eyebrow: 'Inbox',
    eyebrowNumber: '04',
    ask: 'Turn this email into a mission',
    reply: 'parsed, draft held for approval',
    window: 'Work: Inbox',
    title: 'Turn an email',
    titleHighlight: 'into a task',
    intro:
      'An agent reads the request, does the research and drafts the reply for you to check.',
    visual: 'email-routing',
  },
  {
    eyebrow: 'Channels',
    eyebrowNumber: '05',
    ask: 'Link this Slack thread to the board',
    reply: 'handoff preserved',
    window: 'Work: Channels',
    title: 'Ask in Slack,',
    titleHighlight: 'follow it on the board',
    intro:
      'The conversation stays with the task, so nobody has to search for it later.',
    visual: 'slack-routing',
  },
  canvasFeatureSection('06'),
];

function buildRichFeature(slug: string): FeaturePageContent | undefined {
  const base = getFeaturePage(slug);
  if (!base) return undefined;

  const extras = FEATURE_EXTRAS[slug] ?? {};
  const playbookWorkflow = getFeaturePlaybook(slug);
  const sectionOffset = getSubpageSectionOffset({ playbookWorkflow });
  const baseSections = FEATURE_SECTIONS[slug] ?? DEFAULT_FEATURE_SECTIONS;

  return {
    slug: base.slug,
    missionLabel: base.missionLabel,
    title: base.title,
    titleAccent: base.titleAccent,
    description: base.description,
    overviewTitle: base.overviewTitle,
    overviewParagraphs: base.overviewParagraphs,
    benefits: base.benefits,
    demoId: FEATURE_DEMO_MAP[slug] ?? base.demoId,
    playbookWorkflow,
    featureSections: bumpFeatureSectionNumbers(baseSections, sectionOffset),
    meta: base.meta,
  };
}

const richFeatureSlugs = allFeatureSlugs();

const featurePages: Record<string, FeaturePageContent> = Object.fromEntries(
  richFeatureSlugs
    .map((slug) => {
      const page = buildRichFeature(slug);
      return page ? [slug, page] as const : null;
    })
    .filter((entry): entry is [string, FeaturePageContent] => entry !== null),
);

export const richFeaturePageSlugs = new Set(Object.keys(featurePages));

export function getFeaturePageContent(slug: string): FeaturePageContent | undefined {
  return featurePages[slug];
}

export function allRichFeatureSlugs(): string[] {
  return Object.keys(featurePages);
}

export const featureSocialImage = SOCIAL_IMAGE;
