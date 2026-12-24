import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import CompareMark from '@/components/compare/CompareMark';
import Header from '@/components/ui/header';
import HeroSky from '@/components/ui/HeroSky';
import SectionShell from '@/components/ui/SectionShell';
import { alternativeHubMeta, otherAlternatives } from '@/lib/alternativeContent';
import { COMPARISONS, COMPARISONS_CHECKED, type Comparison } from '@/lib/comparisons';
import { buildPageMetadata } from '@/lib/og/buildMetadata';

export const metadata = buildPageMetadata({
  title: alternativeHubMeta.title,
  description: alternativeHubMeta.description,
  canonical: alternativeHubMeta.canonical,
  ogKind: 'hub',
  ogSlug: 'alternatives',
});

const GROUPS: { id: Comparison['group'][]; title: string; intro: string }[] = [
  { id: ['teammates', 'specialist'], title: 'AI teammates and assistants', intro: 'Hosted products you sign up for and start talking to.' },
  { id: ['open'], title: 'Agents you can run yourself', intro: 'Software you install, with the code in public.' },
];

function CompareCard({ item }: { item: Comparison }) {
  return (
    <Link
      href={`/alternatives/${item.slug}`}
      className="group flex flex-col rounded-2xl bg-white p-6 shadow-xs ring-1 ring-black/5 transition-shadow hover:shadow-xl"
    >
      <span className="flex items-center">
        <CompareMark name="Trooper" size={48} />
        <span className="-ml-2"><CompareMark name={item.name} logo={item.logo} size={48} /></span>
        <ArrowRight className="ml-auto h-4 w-4 text-ink-faint transition-transform group-hover:translate-x-1" aria-hidden />
      </span>
      <span className="mt-6 text-lg font-semibold tracking-tight text-ink">{item.title}</span>
      <span className="mt-1.5 text-[15px] leading-relaxed text-ink-muted">{item.description}</span>
    </Link>
  );
}

export default function AlternativesHubPage() {
  return (
    <>
      <Header overHero />
      <div className="marketing-subpage-hero trooper-hero compare-hero">
        <HeroSky />
        <section className="mx-auto max-w-7xl">
          <div className="page-hero-padding px-4 sm:px-6 lg:px-8">
            <h1>Compare Trooper</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed sm:text-lg">
              There are a lot of AI agents now. Here is how Trooper differs from each one, where it is better, and where it
              is not.
            </p>
          </div>
        </section>
      </div>

      <SectionShell noBorder rhythm>
        <div className="space-y-16 sm:space-y-24">
          {GROUPS.map((group) => (
            <section key={group.title}>
              <h2 className="h2-section">{group.title}</h2>
              <p className="lede">{group.intro}</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {COMPARISONS.filter((item) => group.id.includes(item.group)).map((item) => <CompareCard key={item.slug} item={item} />)}
              </div>
            </section>
          ))}

          <section>
            <h2 className="h2-section">The basics, side by side</h2>
            <p className="lede">From each company’s own site, checked {COMPARISONS_CHECKED}.</p>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-[15px]">
                <thead>
                  <tr className="border-b border-black/10 text-ink">
                    {['Product', 'What it is', 'Price', 'Where it runs'].map((head) => (
                      <th key={head} scope="col" className="py-3 pr-6 font-semibold">{head}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-black/[0.07] text-ink">
                    <th scope="row" className="py-3.5 pr-6 font-semibold">Trooper</th>
                    <td className="py-3.5 pr-6">A team of agents for your company</td>
                    <td className="py-3.5 pr-6">$25 per person a month, or $149 once</td>
                    <td className="py-3.5">Your private server, or your machine</td>
                  </tr>
                  {COMPARISONS.map((item) => (
                    <tr key={item.slug} className="border-b border-black/[0.07] text-ink-muted">
                      <th scope="row" className="py-3.5 pr-6 font-medium text-ink">
                        <Link href={`/alternatives/${item.slug}`} className="underline-offset-4 hover:underline">{item.name}</Link>
                      </th>
                      <td className="py-3.5 pr-6">{item.what}</td>
                      <td className="py-3.5 pr-6">{item.pay}</td>
                      <td className="py-3.5">{item.runs}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-ink">More comparisons</h2>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {otherAlternatives().map((page) => (
                <li key={page.slug}>
                  <Link href={`/alternatives/${page.slug}`} className="inline-flex min-h-10 items-center rounded-full px-4 text-sm font-medium text-ink-muted ring-1 ring-black/10 transition-colors hover:bg-canvas-warm hover:text-ink">
                    {page.competitorName}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/ai-coding-ide" className="inline-flex min-h-10 items-center rounded-full px-4 text-sm font-medium text-ink-muted ring-1 ring-black/10 transition-colors hover:bg-canvas-warm hover:text-ink">
                  AI coding tools
                </Link>
              </li>
            </ul>
          </section>
        </div>
      </SectionShell>
    </>
  );
}
