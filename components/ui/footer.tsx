'use client';

import FooterWordmark from '@/components/ui/FooterWordmark';
import PixelButton from '@/components/ui/PixelButton';
import Link from 'next/link';
import { COMPARISON_LIST } from '@/lib/comparisonList';
import { getFaviconUrl } from '@/lib/favicon';
import {
  Twitter,
  Github,
} from 'lucide-react';

const GITHUB_CORE_URL = 'https://github.com/Trooper-AI/trooper-core';

type SocialItem = { label: string; href: string; icon: typeof Github };

const FOOTER_SOCIALS: SocialItem[] = [
  {
    label: 'GitHub',
    href: GITHUB_CORE_URL,
    icon: Github,
  },
  {
    label: 'Twitter (X)',
    href: 'https://twitter.com/absurdfounder',
    icon: Twitter,
  },
];

type LinkItem = {
  label: string;
  href: string;
  external?: boolean;
};

type CellGroup = {
  heading: string;
  links: LinkItem[];
};

type FooterColumn = {
  number: string;
  eyebrow: string;
  groups: CellGroup[];
};

const featureColumn: FooterColumn = {
  number: '02',
  eyebrow: 'Features',
  groups: [
    {
      heading: 'Features',
      links: [
        { label: 'AI Workforce', href: '/features/ai-workforce' },
        { label: 'GitHub Integration', href: '/features/github-integration' },
        { label: 'Task Execution', href: '/features/task-execution' },
        { label: 'Persistent Memory', href: '/features/persistent-memory' },
        { label: 'Browser Control', href: '/features/browser-control' },
        { label: 'System Access', href: '/features/system-access' },
        { label: 'Email & Communication', href: '/features/email-automation' },
        { label: 'Powerful Inbox', href: '/features/inbox' },
        { label: 'Chat Anywhere', href: '/features/chat-interfaces' },
        { label: 'Messaging Channels', href: '/channels' },
        { label: 'Skills & Plugins', href: '/features/skills-plugins' },
        { label: 'Multi-Agent Teams', href: '/features/multi-agent-collaboration' },
        { label: 'Plugin Integrations', href: '/plugin' },
        { label: 'OpenClaw Skills', href: '/integration' },
        { label: 'Agent Loops', href: '/loops' },
        { label: 'Self-host', href: '/self-host' },
        { label: 'Benchmarks', href: '/benchmarks' },
      ],
    },
    {
      heading: 'Get help',
      links: [
        { label: 'Contact us', href: 'mailto:support@troopermail.com' },
        { label: 'Privacy policy', href: '/privacy' },
        { label: 'Terms of service', href: '/terms' },
      ],
    },
  ],
};

const productColumn: FooterColumn = {
  number: '03',
  eyebrow: 'Product',
  groups: [
    {
      heading: 'Product',
      links: [
        { label: 'How it works', href: '/' },
        { label: 'Buddy', href: '/buddy-personal-assistant' },
        { label: 'Pricing', href: '/pricing' },
        { label: 'Resellers', href: '/resellers' },
        { label: 'Changelog', href: 'https://app.trooper.so/changelog', external: true },
        { label: 'Download', href: '/download' },
        { label: 'Dashboard', href: 'https://app.trooper.so', external: true },
      ],
    },
    {
      heading: 'Resources',
      links: [
        { label: 'Industries', href: '/industries' },
        { label: 'Use Cases', href: '/use-cases' },
        { label: 'AI that codes', href: '/use-cases/writes-code' },
        { label: 'Customer service AI', href: '/use-cases/customer-support' },
        { label: 'AI coding IDEs', href: '/ai-coding-ide' },
        { label: 'Affiliate', href: '/affiliate' },
        { label: 'Documentation', href: 'https://docs.openclaw.ai', external: true },
        { label: 'Blog', href: 'https://app.trooper.so/blog', external: true },
      ],
    },
  ],
};

const ecosystemColumn: FooterColumn = {
  number: '04',
  eyebrow: 'Compare',
  groups: [
    {
      heading: 'Compare',
      links: [
        ...COMPARISON_LIST.slice(0, 9).map((item) => ({ label: `vs ${item.name}`, href: `/alternatives/${item.slug}` })),
        { label: 'All comparisons', href: '/alternatives' },
      ],
    },
    {
      heading: 'OpenClaw Ecosystem',
      links: [
        { label: 'OpenClaw AI', href: 'https://openclaw.ai', external: true },
        { label: 'GitHub OpenClaw', href: 'https://github.com/openclaw/openclaw', external: true },
        { label: 'ClawHub Skills', href: 'https://clawhub.com', external: true },
        { label: 'Discord Community', href: 'https://discord.com/invite/clawd', external: true },
        { label: 'OpenClaw Docs', href: 'https://docs.openclaw.ai', external: true },
      ],
    },
  ],
};

function LinkList({ links }: { links: LinkItem[] }) {
  return (
    <ul className="space-y-1.5">
      {links.map((l) => {
        const className =
          'group flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-ink';
        const content = (
          <>
            <span>{l.label}</span>
          </>
        );
        if (l.external) {
          return (
            <li key={l.label}>
              <a
                className={className}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {content}
              </a>
            </li>
          );
        }
        return (
          <li key={l.label}>
            <Link className={className} href={l.href}>
              {content}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function FooterColumnCell({ column }: { column: FooterColumn }) {
  return (
    <div className="flex flex-col gap-8">
      {column.groups.map((group) => (
        <div key={group.heading}>
          <h2 className="mb-3 text-sm font-semibold text-ink">{group.heading}</h2>
          <LinkList links={group.links} />
        </div>
      ))}
    </div>
  );
}

export default function Footer() {
  const linkColumns = [featureColumn, productColumn, ecosystemColumn];
  return (
    <footer className="border-t border-[var(--color-line)] bg-white">
      <div className="mx-auto min-w-0 max-w-7xl px-5 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 gap-y-10 py-10 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-12 lg:grid-cols-[1.1fr_repeat(3,minmax(0,1fr))] lg:gap-x-12 lg:py-14">
          {/* Brand cell */}
          <div className="flex flex-col items-start gap-5 sm:col-span-2 lg:col-span-1">
            <FooterWordmark variant="nav" />
            <p className="text-sm leading-relaxed text-ink-muted">
              AI employees you can give real work to: coding, support, sales, ops. They run loops
              you approved across your tools.
            </p>
            <p className="text-sm text-ink-muted">
              Built by{' '}
              <a
                className="text-ok-600 hover:underline"
                href="https://twitter.com/absurdfounder"
                target="_blank"
                rel="noopener noreferrer"
              >
                @absurdfounder
              </a>
              .
            </p>
            <p className="text-sm text-ink-muted">
              <Link
                href="/characters"
                className="underline decoration-neutral-300 underline-offset-2 transition-colors hover:text-ink hover:decoration-neutral-500"
              >
                Character builder
              </Link>
            </p>
            <ul className="mt-auto space-y-1.5 pt-2">
              {FOOTER_SOCIALS.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.label}>
                    <a
                      className="flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-ink"
                      target="_blank"
                      rel="noopener noreferrer"
                      href={item.href}
                    >
                      <Icon className="h-3.5 w-3.5 text-ink-faint" />
                      <span>{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Link cells */}
          {linkColumns.map((col) => (
            <FooterColumnCell key={col.number} column={col} />
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-start gap-4 border-t border-[var(--color-line)] py-5 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink-muted md:text-sm">
            <span>© Boring Sites LLC. All rights reserved.</span>
            <Link href="/privacy" className="hover:text-ink">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-ink">
              Terms
            </Link>
          </div>
          <div className="flex flex-wrap items-stretch justify-start gap-3">
            <a
              href="https://turbo0.com/item/trooper-ai-workforce"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Trooper is listed on Turbo0"
              className="hidden"
            >
              <img
                src="https://img.turbo0.com/badge-listed-light.svg"
                alt="Listed on Turbo0"
                className="h-[54px] w-auto"
              />
            </a>
            <PixelButton
              href={GITHUB_CORE_URL}
              external
              size="sm"
              variant="outline"
              tone="dark"
              ariaLabel="Trooper open source on GitHub"
              icon={<Github className="h-3.5 w-3.5" strokeWidth={2} />}
            >
              Open Source
            </PixelButton>
            <PixelButton
              href="https://openclaw.ai"
              external
              size="sm"
              variant="outline"
              tone="dark"
              ariaLabel="Powered by OpenClaw"
            >
              <span className="inline-flex items-center gap-2">
                <span className="font-medium text-ink-faint">Powered by</span>
                <img
                  src={getFaviconUrl('openclaw.ai', 32)}
                  alt=""
                  className="h-3.5 w-3.5 rounded-sm"
                  loading="lazy"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/images/trooper-logomark-64.webp';
                  }}
                />
                <span>OpenClaw</span>
              </span>
            </PixelButton>
          </div>
        </div>

        {/* Giant tr + live mono characters + per. watermark */}
        <div className="overflow-x-hidden border-t border-[var(--color-line)] pb-5 pt-3 sm:pb-6 sm:pt-4 md:pb-8">
          <FooterWordmark />
        </div>
      </div>
    </footer>
  );
}
