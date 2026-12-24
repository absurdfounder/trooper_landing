import Link from 'next/link';
import { ArrowDown, ArrowUpRight, Globe, Server } from 'lucide-react';

type Card = {
  name: string;
  icon: 'apple' | 'windows' | 'android' | 'web' | 'server';
  facts: [label: string, value: string][];
  action?: { label: string; href: string; external?: boolean; download?: boolean };
};

const READY: Card[] = [
  {
    name: 'Mac',
    icon: 'apple',
    facts: [['System', 'macOS 12 or later'], ['Processor', 'Apple silicon or Intel'], ['Download', '353 MB']],
    action: { label: 'Download for Mac', href: '/download/mac', download: true },
  },
  {
    name: 'Web',
    icon: 'web',
    facts: [['System', 'Any'], ['Needs', 'A current browser'], ['Install', 'Nothing']],
    action: { label: 'Open Trooper', href: 'https://app.trooper.so', external: true },
  },
  {
    name: 'Your own machine',
    icon: 'server',
    facts: [['System', 'Laptop or virtual machine'], ['Setup', 'One command'], ['Price', '$149 once']],
    action: { label: 'See how it works', href: '/self-host' },
  },
];

const SOON: { name: string; icon: Card['icon'] }[] = [
  { name: 'Windows', icon: 'windows' },
  { name: 'iPhone and iPad', icon: 'apple' },
  { name: 'Android', icon: 'android' },
];

function Icon({ icon, className }: { icon: Card['icon']; className: string }) {
  if (icon === 'web') return <Globe className={className} strokeWidth={1.75} aria-hidden />;
  if (icon === 'server') return <Server className={className} strokeWidth={1.75} aria-hidden />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/images/platforms/${icon}.svg`} alt="" className={`theme-invert object-contain ${className}`} />;
}

const button = 'inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full px-5 text-[15px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current';

/** Where Trooper runs today, then what is on the way. Only list a platform as ready when its build is public. */
export default function PlatformCards() {
  return (
    <div>
      <div className="grid gap-4 md:grid-cols-3">
        {READY.map((card) => {
          const primary = Boolean(card.action?.download);
          const className = `${button} ${primary ? 'btn-ink' : 'text-ink ring-1 ring-black/[0.12] hover:bg-canvas-warm'}`;
          const inner = (
            <>
              {card.action!.label}
              {primary ? <ArrowDown className="h-4 w-4" aria-hidden /> : card.action!.external ? <ArrowUpRight className="h-4 w-4" aria-hidden /> : null}
            </>
          );
          return (
            <article key={card.name} className="flex flex-col rounded-2xl bg-white p-6 shadow-xs ring-1 ring-black/[0.06]">
              <Icon icon={card.icon} className="h-8 w-8 text-ink" />
              <h3 className="mt-5 text-xl font-semibold tracking-tight text-ink">{card.name}</h3>
              <dl className="mb-7 mt-4 text-[14px]">
                {card.facts.map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4 border-b border-black/[0.06] py-2.5 last:border-0">
                    <dt className="text-ink-faint">{label}</dt>
                    <dd className="text-right text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-auto">
                {card.action!.external
                  ? <a href={card.action!.href} target="_blank" rel="noopener noreferrer" className={className}>{inner}</a>
                  : <Link href={card.action!.href} className={className}>{inner}</Link>}
              </div>
            </article>
          );
        })}
      </div>
      <ul className="mt-4 grid gap-4 sm:grid-cols-3" aria-label="Coming soon">
        {SOON.map((item) => (
          <li key={item.name} className="flex items-center gap-3 rounded-2xl bg-canvas-warm px-5 py-4 text-[15px]">
            <Icon icon={item.icon} className="h-5 w-5 opacity-70" />
            <span className="font-medium text-ink">{item.name}</span>
            <span className="ml-auto text-sm text-ink-muted">Coming soon</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
