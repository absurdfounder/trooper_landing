/**
 * The products we compare against, without the long text. The header and footer load on
 * every page, so they read this file. The pages themselves are in lib/comparisons.ts.
 */
export type ComparisonListItem = {
  slug: string;
  name: string;
  /** One line under the name in menus, on cards and in the hub table. */
  what: string;
  /** Black marks flip to white in dark mode. No logo means a letter tile. */
  logo?: { src: string; mono?: boolean };
};

export const COMPARISON_LIST: ComparisonListItem[] = [
  { slug: 'grok-bot', name: 'Grok Bot', what: 'AI teammates in the cloud', logo: { src: '/images/compare/grok-bot.svg', mono: true } },
  { slug: 'openclaw', name: 'OpenClaw', what: 'The engine Trooper is built on', logo: { src: '/images/compare/openclaw.svg' } },
  { slug: 'hermes', name: 'Hermes Agent', what: 'A self-improving open-source agent', logo: { src: '/images/compare/hermes.svg', mono: true } },
  { slug: 'claude-cowork', name: 'Claude Cowork', what: 'Anthropic’s agent for office work', logo: { src: '/images/compare/claude-cowork.svg' } },
  { slug: 'chatgpt-dots', name: 'ChatGPT dots', what: 'A personal assistant inside ChatGPT', logo: { src: '/images/compare/chatgpt-dots.svg', mono: true } },
  { slug: 'muse', name: 'Muse', what: 'Meta’s personal agent', logo: { src: '/images/compare/muse.svg' } },
  { slug: 'manus', name: 'Manus', what: 'A general agent for one-off jobs', logo: { src: '/images/compare/manus.svg', mono: true } },
  { slug: 'devin', name: 'Devin', what: 'An AI software engineer', logo: { src: '/images/compare/devin.svg' } },
  { slug: 'viktor', name: 'Viktor', what: 'One AI employee in Slack or Teams' },
  { slug: 'paperclip', name: 'Paperclip', what: 'Manages agents you bring' },
  { slug: 'instinct', name: 'Instinct', what: 'A personal assistant you text or call' },
  { slug: 'openbot', name: 'OpenBot', what: 'A desktop app for a team of agents' },
];
