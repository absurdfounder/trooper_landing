import { ArrowRight } from 'lucide-react';
import HeroDownloadButtons from '@/components/HeroDownloadButtons';
import TrooperAppDashboardDemo from '@/components/TrooperAppDashboardDemo';
import HeroSky from '@/components/ui/HeroSky';

const PROVIDERS = [
  { name: 'Codex', icon: '/images/providers/openai.svg' },
  { name: 'Claude', icon: '/images/desktop/dock/claude.svg' },
  { name: 'Gemini', icon: '/images/providers/google.svg' },
  { name: 'Grok', icon: '/images/providers/xai.svg' },
] as const;

/** Home hero: a day or night sky, one headline, two actions and the product. */
export default function DesktopHero() {
  return (
    <section className="trooper-hero">
      <HeroSky />

      <div className="trooper-hero-content keep-light relative z-10">
        <h1 className="trooper-hero-title">
          <span>An AI team for</span>
          <span>your whole company.</span>
        </h1>

        <p className="trooper-hero-sub mx-auto mt-5 max-w-[40rem] text-pretty text-base leading-relaxed text-white/95 sm:mt-6 sm:text-lg">
          Give agents real jobs: fix a bug, answer a customer, chase a lead. They share one board and one memory, and run on the Claude or ChatGPT plan you already have.
        </p>

        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row">
          <HeroDownloadButtons split className="hero-download-control w-full justify-center sm:w-auto" />
          <a
            href="https://app.trooper.so?ref=herolanding"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-cta-ghost inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
          >
            Try it free <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
        </div>

        <ul className="trooper-hero-sub mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] font-medium text-white/95" aria-label="Works with">
          {PROVIDERS.map((provider) => (
            <li key={provider.name} className="inline-flex items-center gap-1.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={provider.icon} alt="" className="h-3.5 w-3.5 object-contain brightness-0 invert" />
              {provider.name}
            </li>
          ))}
        </ul>
      </div>

      <div className="hero-product-preview relative z-10">
        <TrooperAppDashboardDemo />
      </div>
    </section>
  );
}
