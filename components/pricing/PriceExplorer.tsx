'use client';

import { useId, useRef, useState, type PointerEvent } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Minus, Plus } from 'lucide-react';

import PixelButton from '@/components/ui/PixelButton';
import { formatUsd, PRICING_USD } from '@/lib/pricing';

type PlanId = 'hosted' | 'self';
type ModelId = 'plan' | 'keys' | 'credits';

const MAX_PEOPLE = 50;

const PLANS: { id: PlanId; label: string }[] = [
  { id: 'hosted', label: 'We host it' },
  { id: 'self', label: 'You install it' },
];

const MODELS: { id: ModelId; label: string; note: string }[] = [
  { id: 'plan', label: 'A plan I have', note: 'Billed to your own plan' },
  { id: 'keys', label: 'My API keys', note: 'Billed by your provider' },
  { id: 'credits', label: 'Trooper credits', note: 'Top up when you need to' },
];

const INCLUDED: Record<PlanId, string[]> = {
  hosted: ['As many agents as you want', 'A private cloud computer', 'Shared memory for the team'],
  self: ['As many agents as you want', 'Runs on a machine you own', '30-day money-back guarantee'],
};

/** Old digits roll out, new ones roll in. Screen readers get the plain number. */
function RollingPrice({ value }: { value: string }) {
  return (
    <span className="inline-flex" aria-hidden>
      {value.split('').map((char, index) => (
        <span key={value.length - index} className="relative inline-flex overflow-hidden px-[0.03em] -mx-[0.03em]">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={char}
              initial={{ y: '-70%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '70%', opacity: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="inline-block"
            >
              {char}
            </motion.span>
          </AnimatePresence>
        </span>
      ))}
    </span>
  );
}

/** The big price, with a glass lens that follows the pointer and magnifies what is under it. */
function PriceLens({ value }: { value: string }) {
  const box = useRef<HTMLDivElement>(null);
  const move = (event: PointerEvent<HTMLDivElement>) => {
    const el = box.current;
    if (!el || event.pointerType === 'touch') return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--lens-x', `${event.clientX - rect.left}px`);
    el.style.setProperty('--lens-y', `${event.clientY - rect.top}px`);
    el.dataset.lens = 'on';
  };
  const leave = () => { if (box.current) box.current.dataset.lens = 'off'; };
  return (
    <div ref={box} onPointerMove={move} onPointerLeave={leave} data-lens="off" className="price-lens">
      <span className="price-lens-text"><RollingPrice value={value} /></span>
      <span className="price-lens-glass" aria-hidden>
        <span className="price-lens-zoom"><span className="price-lens-text">{value}</span></span>
      </span>
    </div>
  );
}

function Choice<T extends string>({ legend, options, value, onChange, hidden }: { legend: string; options: { id: T; label: string }[]; value: T; onChange: (id: T) => void; hidden?: boolean }) {
  const name = useId();
  return (
    <fieldset className="min-w-0">
      <legend className={hidden ? 'sr-only' : 'mb-2 text-sm font-medium text-ink'}>{legend}</legend>
      <div className="flex flex-wrap gap-1 rounded-[22px] bg-canvas-warm p-1 sm:inline-flex sm:rounded-full">
        {options.map((option) => (
          <label key={option.id} className="relative flex-1 cursor-pointer sm:flex-none">
            <input type="radio" name={name} value={option.id} checked={value === option.id} onChange={() => onChange(option.id)} className="peer sr-only" />
            {value === option.id ? <motion.span layoutId={name} className="absolute inset-0 rounded-full bg-white shadow-xs ring-1 ring-black/[0.08]" transition={{ type: 'spring', stiffness: 420, damping: 36 }} /> : null}
            <span className="relative flex min-h-10 items-center justify-center whitespace-nowrap rounded-full px-4 text-sm font-medium text-ink-muted transition-colors peer-checked:text-ink peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-ink">
              {option.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Stepper({ people, onStep }: { people: number; onStep: (by: number) => void }) {
  const button = 'flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-white disabled:opacity-35';
  return (
    <div>
      <p id="price-people" className="mb-2 text-sm font-medium text-ink">People on your team</p>
      <div className="inline-flex items-center rounded-full bg-canvas-warm p-1" role="group" aria-labelledby="price-people">
        <button type="button" className={button} disabled={people <= 1} onClick={() => onStep(-1)} aria-label="One person fewer"><Minus className="h-4 w-4" aria-hidden /></button>
        <output className="w-12 text-center text-base font-semibold tabular-nums text-ink">{people}</output>
        <button type="button" className={button} disabled={people >= MAX_PEOPLE} onClick={() => onStep(1)} aria-label="One person more"><Plus className="h-4 w-4" aria-hidden /></button>
      </div>
    </div>
  );
}

/** Trooper's price as something to play with: pick a plan, add people, see the total. */
export default function PriceExplorer({ titleAs: Title = 'h2', showFullPricingLink = false }: { titleAs?: 'h1' | 'h2'; showFullPricingLink?: boolean }) {
  const [plan, setPlan] = useState<PlanId>('hosted');
  const [people, setPeople] = useState(1);
  const [model, setModel] = useState<ModelId>('plan');

  const hosted = plan === 'hosted';
  const total = formatUsd(hosted ? PRICING_USD.seatMonthly * people : PRICING_USD.selfInstallLifetime);
  const unit = hosted ? 'a month' : 'once';
  // Credits belong to the hosted plan. A self install brings its own models.
  const models = hosted ? MODELS : MODELS.filter((item) => item.id !== 'credits');
  const chosen = models.find((item) => item.id === model) ?? models[0];

  return (
    <div className="mx-auto max-w-5xl">
      <div className="text-center">
        <Title className="h2-section mx-auto">Pay for people, not agents</Title>
        <p className="lede mx-auto">Add as many agents as the work needs. Your price only changes when a person joins.</p>
        <div className="mt-8 flex justify-center">
          <Choice legend="How Trooper runs" hidden options={PLANS} value={plan} onChange={setPlan} />
        </div>
      </div>

      <p className="sr-only" aria-live="polite">{total} {unit}</p>
      <PriceLens value={total} />
      <p className="text-center text-base text-ink-muted" data-testid="plan-price">
        {hosted
          ? <>{unit}, {people === 1 ? 'for one person' : `for ${people} people at ${formatUsd(PRICING_USD.seatMonthly)} each`}. Free for the first 7 days.</>
          : <>{unit}, for one person, on a machine you own.</>}
      </p>

      <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[15px] text-ink" aria-label="Included">
        {INCLUDED[plan].map((item) => (
          <li key={item} className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-ok-600" strokeWidth={2.5} aria-hidden />{item}</li>
        ))}
      </ul>

      <div className="mt-10 grid gap-8 rounded-3xl bg-white p-6 shadow-xs ring-1 ring-black/[0.06] sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-12">
        <div className="space-y-7">
          {hosted ? <Stepper people={people} onStep={(by) => setPeople((now) => Math.min(MAX_PEOPLE, Math.max(1, now + by)))} /> : (
            <p className="max-w-md text-[15px] leading-relaxed text-ink-muted">
              Install it on your laptop or a virtual machine and keep it for life. To add teammates or keep agents working
              while your computer is off, choose the hosted plan.
            </p>
          )}
          <Choice legend="Who pays for the AI models" options={models} value={chosen.id} onChange={setModel} />
        </div>
        <div className="flex flex-col">
          <dl className="text-[15px]">
            <div className="flex justify-between gap-4 border-b border-black/[0.07] pb-3">
              <dt className="text-ink-muted">{hosted ? `Trooper, ${people} ${people === 1 ? 'person' : 'people'}` : 'Trooper, self install'}</dt>
              <dd className="font-medium tabular-nums text-ink">{total}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-black/[0.07] py-3">
              <dt className="whitespace-nowrap text-ink-muted">AI models</dt>
              <dd className="text-right text-ink">{chosen.note}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 pt-4">
              <dt className="font-semibold text-ink">To Trooper</dt>
              <dd className="font-semibold text-ink"><span className="text-xl tabular-nums">{total}</span> {unit}</dd>
            </div>
          </dl>
          <PixelButton
            href={hosted ? 'https://app.trooper.so' : '/self-host'}
            {...(hosted ? { external: true } : {})}
            size="lg"
            tone="dark"
            className="mt-6 w-full"
            icon={<ArrowRight className="h-4 w-4" aria-hidden />}
          >
            {hosted ? 'Start your 7 free days' : 'See how to install it'}
          </PixelButton>
          {showFullPricingLink ? <Link href="/pricing" className="link-mono mx-auto mt-4">See everything that’s included</Link> : null}
        </div>
      </div>
    </div>
  );
}
