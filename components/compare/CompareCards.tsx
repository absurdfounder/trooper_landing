import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { COMPARISON_LIST } from '@/lib/comparisonList';
import CompareMark from './CompareMark';

/** Every full comparison as a small card, for the home page. */
export default function CompareCards() {
  return (
    <>
      <h2 className="h2-section">See how Trooper compares</h2>
      <p className="lede">What each one costs, what it does better, and when you should pick it instead.</p>
      <ul className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {COMPARISON_LIST.map((item) => (
          <li key={item.slug} className="min-w-0">
            <Link
              href={`/alternatives/${item.slug}`}
              className="group flex h-full min-w-0 flex-col gap-3 rounded-2xl bg-canvas-section p-4 transition-colors hover:bg-canvas-warm sm:flex-row sm:items-center"
            >
              <CompareMark name={item.name} logo={item.logo} size={40} />
              <span className="min-w-0 flex-1 text-[15px] font-medium text-ink"><span className="text-ink-muted">vs</span> {item.name}</span>
              <ArrowRight className="hidden h-4 w-4 shrink-0 text-ink-faint transition-transform group-hover:translate-x-0.5 sm:block" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
