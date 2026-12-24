import Link from 'next/link';

import PlatformCards from '@/components/download/PlatformCards';
import FAQ from '@/components/faq';
import Header from '@/components/ui/header';
import HeroSky from '@/components/ui/HeroSky';
import SectionShell from '@/components/ui/SectionShell';

const STEPS = [
  { title: 'Open the app', body: 'Install Trooper on your Mac, or open it in your browser. Sign in or create a workspace.' },
  { title: 'Connect a model', body: 'Use the Claude or ChatGPT plan you have, an API key, or Trooper credits.' },
  { title: 'Give the first job', body: 'Write it the way you would tell a colleague. The task shows up on your board.' },
];

export default function DownloadClient() {
  return (
    <>
      <Header overHero />
      <div className="marketing-subpage-hero trooper-hero compare-hero">
        <HeroSky />
        <section className="mx-auto max-w-7xl">
          <div className="page-hero-padding px-4 sm:px-6 lg:px-8">
            <h1>Download Trooper</h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed sm:text-lg">
              Get the Mac app or use your browser. You’ll find the same agents, chats and tasks in both.
            </p>
          </div>
        </section>
      </div>

      <SectionShell noBorder rhythm>
        <h2 className="sr-only">Choose your platform</h2>
        <PlatformCards />
        <p className="mt-6 text-[15px] text-ink-muted">
          On your phone today? Message your agents from{' '}
          <Link href="/channels" className="text-ink underline underline-offset-4">WhatsApp, iMessage, Slack or Telegram</Link>.
        </p>
      </SectionShell>

      <SectionShell noBorder rhythm>
        <h2 className="h2-section">Your first job in three steps</h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <li key={step.title} className="border-t border-black/10 pt-5">
              <h3 className="text-lg font-semibold tracking-tight text-ink">{index + 1}. {step.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </SectionShell>

      <SectionShell noBorder rhythm>
        <FAQ />
      </SectionShell>
    </>
  );
}
