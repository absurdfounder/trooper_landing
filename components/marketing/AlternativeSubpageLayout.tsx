import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown } from 'lucide-react';

import CompareMark from '@/components/compare/CompareMark';
import Header from '@/components/ui/header';
import HeroSky from '@/components/ui/HeroSky';
import PixelButton from '@/components/ui/PixelButton';
import SectionShell from '@/components/ui/SectionShell';
import type { AlternativePageContent } from '@/lib/alternativeContent';
import { COMPARISONS, COMPARISONS_CHECKED, COMPARISONS_CHECKED_ISO, type CompareRow } from '@/lib/comparisons';

function BetterTag({ children }: { children: string }) {
  return (
    <span className="ml-1.5 inline-block whitespace-nowrap rounded-full bg-ok-50 px-2 py-0.5 align-[1px] text-[11px] font-semibold text-ok-700">
      {children}
    </span>
  );
}

function ChooseCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl bg-canvas-warm p-6 sm:p-7">
      <h3 className="text-[17px] font-semibold tracking-tight text-ink">{title}</h3>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-ink-muted">
            <Check className="mt-1 h-4 w-4 shrink-0 text-ok-600" strokeWidth={2.5} aria-hidden />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function GlanceTable({ rows, name }: { rows: CompareRow[]; name: string }) {
  return (
    <table className="mt-8 block w-full text-left text-[15px] leading-relaxed md:table md:table-fixed">
      <thead className="sr-only md:not-sr-only md:table-header-group">
        <tr className="border-b border-black/10">
          <th scope="col" className="w-[22%] py-3 pr-4"><span className="sr-only">Topic</span></th>
          <th scope="col" className="py-3 pr-6 font-semibold text-ink">Trooper</th>
          <th scope="col" className="py-3 font-semibold text-ink">{name}</th>
        </tr>
      </thead>
      <tbody className="block md:table-row-group">
        {rows.map((row) => (
          <tr key={row.label} className="block border-b border-black/[0.07] py-5 md:table-row md:py-0">
            <th scope="row" className="block pb-2 font-semibold text-ink md:table-cell md:py-4 md:pr-4 md:align-top md:font-medium">
              {row.label}
            </th>
            <td className="block pb-2 text-ink-muted md:table-cell md:py-4 md:pr-6 md:align-top">
              <span className="mr-1.5 font-medium text-ink md:hidden">Trooper:</span>
              {row.trooper}
              {row.better === 'trooper' ? <BetterTag>Better</BetterTag> : null}
            </td>
            <td className="block text-ink-muted md:table-cell md:py-4 md:align-top">
              <span className="mr-1.5 font-medium text-ink md:hidden">{name}:</span>
              {row.them}
              {row.better === 'them' ? <BetterTag>Better</BetterTag> : null}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const count = (rows: CompareRow[], who: CompareRow['better']) => rows.filter((row) => row.better === who).length;

export default function AlternativeSubpageLayout({ content }: { content: AlternativePageContent }) {
  const name = content.competitorName;
  const ours = count(content.rows, 'trooper');
  const theirs = count(content.rows, 'them');
  const at = COMPARISONS.findIndex((item) => item.slug === content.slug);
  const more = [1, 2, 3].map((step) => COMPARISONS[(at + step) % COMPARISONS.length]);

  const faqSchema = content.faqs?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        dateModified: COMPARISONS_CHECKED_ISO,
        mainEntity: content.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      }
    : null;

  return (
    <>
      {faqSchema ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      ) : null}
      <Header overHero />
      <div className="marketing-subpage-hero trooper-hero compare-hero">
        <HeroSky />
        <section className="mx-auto max-w-7xl">
          <div className="page-hero-padding px-4 sm:px-6 lg:px-8">
            <div className="mb-7 flex items-center justify-center gap-4">
              <CompareMark name="Trooper" size={68} />
              <span className="text-sm font-medium text-white/90">vs</span>
              <CompareMark name={name} logo={content.logo} size={68} />
            </div>
            <h1>{content.title}</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed sm:text-lg">{content.description}</p>
            {content.sources ? (
              <p className="mt-4 text-sm">
                Checked {COMPARISONS_CHECKED}. <a href="#sources" className="underline underline-offset-4">See our sources</a>
              </p>
            ) : null}
          </div>
        </section>
      </div>

      <SectionShell noBorder rhythm>
        <div className="mx-auto max-w-5xl">
          <Link href="/alternatives" className="inline-flex items-center gap-1.5 text-sm text-ink-muted transition-colors hover:text-ink">
            <ArrowLeft className="h-4 w-4" aria-hidden /> All comparisons
          </Link>

          <h2 className="h2-section mt-8">The short answer</h2>
          <p className="mt-5 max-w-3xl text-pretty text-lg leading-relaxed text-ink-muted">{content.short}</p>
          <div className={`mt-8 grid gap-4 ${content.chooseThem ? 'md:grid-cols-2' : ''}`}>
            <ChooseCard title="Choose Trooper if" items={content.chooseTrooper} />
            {content.chooseThem ? <ChooseCard title={`Choose ${name} if`} items={content.chooseThem} /> : null}
          </div>

          <div className="mt-16 sm:mt-24">
            <h2 className="h2-section">At a glance</h2>
            {ours + theirs > 0 ? (
              <p className="lede">
                Out of {content.rows.length} topics, Trooper is better on {ours} and {name} is better on {theirs}. The rest
                depends on what you need.
              </p>
            ) : null}
            <GlanceTable rows={content.rows} name={name} />
          </div>

          {content.difference.length ? (
            <div className="mt-16 max-w-3xl sm:mt-24">
              <h2 className="h2-section">What is really different</h2>
              <div className="mt-6 space-y-4 text-pretty text-[17px] leading-relaxed text-ink-muted">
                {content.difference.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </div>
          ) : null}

          {content.sections?.length ? (
            <div className="mt-14 divide-y divide-black/[0.07] border-y border-black/[0.07]">
              {content.sections.map((section) => (
                <section key={section.title} className="grid gap-5 py-8 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)_minmax(0,1.2fr)] md:gap-8">
                  <h3 className="text-xl font-semibold tracking-tight text-ink">{section.title}</h3>
                  <p className="text-[15px] leading-relaxed text-ink-muted">
                    <span className="mb-1 block font-semibold text-ink">Trooper</span>
                    {section.trooper}
                  </p>
                  <p className="text-[15px] leading-relaxed text-ink-muted">
                    <span className="mb-1 block font-semibold text-ink">{name}</span>
                    {section.them}
                  </p>
                </section>
              ))}
            </div>
          ) : null}

          {content.faqs?.length ? (
            <div className="mt-16 sm:mt-24">
              <h2 className="h2-section">Questions</h2>
              <div className="mt-6 max-w-3xl divide-y divide-black/[0.07] border-y border-black/[0.07]">
                {content.faqs.map((faq) => (
                  <details key={faq.question} className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[17px] font-medium text-ink [&::-webkit-details-marker]:hidden">
                      {faq.question}
                      <ChevronDown className="h-4 w-4 shrink-0 text-ink-faint transition-transform group-open:rotate-180" aria-hidden />
                    </summary>
                    <p className="max-w-2xl pb-6 text-[15px] leading-relaxed text-ink-muted">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          ) : null}

          {content.sources?.length ? (
            <div id="sources" className="mt-16 scroll-mt-24 text-sm leading-relaxed text-ink-muted sm:mt-24">
              <h2 className="font-semibold text-ink">Sources</h2>
              <p className="mt-2 max-w-2xl">
                What we say about {name} comes from these pages, last read on {COMPARISONS_CHECKED}. Products change
                quickly. If something here is wrong, email{' '}
                <a href="mailto:support@troopermail.com" className="text-ink underline underline-offset-4">support@troopermail.com</a>{' '}
                and we will fix it.
              </p>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                {content.sources.map((source) => (
                  <li key={source.href}>
                    <a href={source.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-ink underline-offset-4 hover:underline">
                      {source.label} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </SectionShell>

      <SectionShell noBorder rhythm bgClass="bg-canvas-section">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 className="h2-section">See if it fits your team.</h2>
              <p className="lede">Try Trooper for 7 days. Bring the AI plan you already have.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <PixelButton href="https://app.trooper.so" external size="lg" tone="dark" icon={<ArrowRight className="h-4 w-4" />}>
                Start a workspace
              </PixelButton>
              <PixelButton href="/download" size="lg" variant="outline" tone="dark">Download</PixelButton>
            </div>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {more.map((item) => (
              <Link key={item.slug} href={`/alternatives/${item.slug}`} className="group flex min-w-0 items-center gap-4 rounded-2xl bg-white p-4 shadow-xs ring-1 ring-black/5 transition-shadow hover:shadow-xl">
                <CompareMark name={item.name} logo={item.logo} size={44} />
                <span className="min-w-0">
                  <span className="block font-semibold text-ink">vs {item.name}</span>
                  <span className="block truncate text-sm text-ink-muted">{item.what}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </SectionShell>
    </>
  );
}
