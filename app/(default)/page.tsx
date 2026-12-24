import { ogImageMeta } from '@/lib/og/url';

const homeOg = ogImageMeta('home', 'Trooper: an AI team for your whole company');
const homeDescription = 'Agents that fix bugs, answer customers and chase leads. They share one board and one memory, and run on the Claude or ChatGPT plan you already have. Free for 7 days.';

export const metadata = {
  metadataBase: new URL('https://trooper.so'),
  title: 'Trooper: an AI team for your whole company',
  description: homeDescription,
  alternates: {
    canonical: 'https://trooper.so',
  },
  openGraph: {
    title: 'Trooper: an AI team for your whole company',
    description: homeDescription,
    url: 'https://trooper.so',
    siteName: 'Trooper',
    images: homeOg.openGraph!.images,
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: "summary_large_image",
    title: 'Trooper: an AI team for your whole company',
    description: homeDescription,
    site: '@trooper_so',
    images: homeOg.twitter!.images,
  },
  keywords: [
    'trooper',
    'ai teammates',
    'ai employees',
    'ai workforce',
    'loop api',
    'self-host ai agents',
    'openclaw',
  ],
}

import dynamic from 'next/dynamic'
import Link from 'next/link'
import Hero from '@/components/hero'
import Header from '@/components/ui/header'
import IntegrationScroller from '@/components/IntegrationScroller'
import { getIntegrationTiles } from '@/lib/integrationScroller'
import { PLUGIN_CATALOG_COUNT } from '@/lib/pluginCatalog'
import FAQ from '@/components/faq'
import SectionShell from '@/components/ui/SectionShell'
import ComputerUseSection from '@/components/ComputerUseSection'
import CompareCards from '@/components/compare/CompareCards'
import PlatformCards from '@/components/download/PlatformCards'
import PriceExplorer from '@/components/pricing/PriceExplorer'
import WhatTrooperDoes from '@/components/WhatTrooperDoes'
import PlansFlowSection from '@/components/moat/PlansFlowSection'

const MobileChannelsSection = dynamic(() => import('@/components/MobileChannelsSection'))

const USE_CASES = [
  ['AI that codes', '/use-cases/writes-code'],
  ['Customer service AI', '/use-cases/customer-support'],
  ['Lead generation agent', '/use-cases/lead-generation'],
  ['Find email', '/use-cases/find-emails'],
  ['Browser agent', '/use-cases/uses-browser'],
  ['AI for small business', '/use-cases/small-business'],
  ['AI for startups', '/use-cases/startups'],
  ['AI employees, compared', '/alternatives'],
  ['AI coding IDEs, including the free ones', '/ai-coding-ide'],
  ['OpenClaw for a company', '/features/openclaw-powered'],
] as const

/**
 * Home keeps to one idea per section and stays short. The deeper material lives on its
 * own page: the Loop API on /loops, the brain as an MCP on /features/persistent-memory,
 * model routing on /benchmarks, and every capability row on /features/ai-workforce.
 */
export default function Home() {
  return (
    <div className="overflow-x-clip">
      <Header overHero />
      <Hero />

      <SectionShell rhythm noBorder>
        <IntegrationScroller tiles={getIntegrationTiles(36)} totalCount={PLUGIN_CATALOG_COUNT} />
      </SectionShell>

      <SectionShell rhythm noBorder>
        <WhatTrooperDoes />
      </SectionShell>

      <ComputerUseSection />

      <SectionShell rhythm noBorder>
        <PlansFlowSection />
      </SectionShell>

      <MobileChannelsSection />

      <SectionShell id="pricing" rhythm noBorder>
        <PriceExplorer showFullPricingLink />
      </SectionShell>

      <SectionShell id="download" rhythm noBorder>
        <h2 className="h2-section">Download it, or open it in your browser</h2>
        <p className="lede">Both open the same workspace, so you can start in one and carry on in the other.</p>
        <div className="mt-10"><PlatformCards /></div>
      </SectionShell>

      <SectionShell rhythm noBorder>
        <CompareCards />
      </SectionShell>

      <SectionShell rhythm noBorder>
        <FAQ />
        <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-2 sm:mt-16" aria-label="More about Trooper">
          {USE_CASES.map(([label, href]) => (
            <li key={href}>
              <Link className="text-sm text-ink-muted transition-colors hover:text-ink" href={href}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </SectionShell>
    </div>
  )
}
