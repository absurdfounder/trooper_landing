'use client';

import { motion } from 'framer-motion';
import { Check, KeyRound, Lock, ServerCog } from 'lucide-react';

const controls = [
  { label: 'Pause', colorClass: 'text-white/55' },
  { label: 'Resume', colorClass: 'text-ok-300' },
  { label: 'Take over', colorClass: 'text-white' },
  { label: 'Reassign', colorClass: 'text-white/70' },
  { label: 'Stop', colorClass: 'text-white' },
] as const;

const guarantees = [
  {
    icon: Check,
    title: 'Say what needs a yes',
    body: 'Pick the actions that wait for a person, such as merging code, sending an email or starting a campaign.',
  },
  {
    icon: KeyRound,
    title: 'Use your own AI account',
    body: 'Connect a plan or API key you already have and pay the provider directly. Each company gets its own separate workspace.',
  },
  {
    icon: ServerCog,
    title: 'Run it on your own machine',
    body: 'Install Trooper on a laptop or server you own. Bigger companies can ask us about SSO and a private network.',
  },
  {
    icon: Lock,
    title: 'Stop anything, any time',
    body: 'Pause an agent, take over its task or give the job to someone else.',
  },
] as const;

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Trust band.
 *
 * States the guarantee as a sentence, then backs it with four narrow claims —
 * each one something the product actually does. Deliberately no compliance
 * badges: nothing here should assert a certification the company has not
 * published.
 */
type GovernanceSectionProps = {
  /** Position in the host page's numbered section rhythm. */
  eyebrowNumber?: string;
};

export default function GovernanceSection({ eyebrowNumber = '06' }: GovernanceSectionProps) {
  return (
    <div id="governance" className="scroll-mt-24 py-12 sm:py-20">
      <motion.div
        className="max-w-3xl"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease }}
        viewport={{ once: true, margin: '-40px' }}
      >
        <h2 className="h2-section-dark">
          You decide how far they can go
        </h2>
      </motion.div>

      <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 md:mt-12 lg:grid-cols-4">
        {guarantees.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: Math.min(index, 3) * 0.07, ease }}
              viewport={{ once: true, margin: '-20px' }}
              className="rounded-2xl bg-white/[0.045] p-5 sm:p-6"
            >
              <Icon className="h-7 w-7 text-white" strokeWidth={1.25} aria-hidden="true" />
              <h3 className="mt-4 font-sans text-base text-white sm:text-lg">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{item.body}</p>
            </motion.article>
          );
        })}
      </div>

      <motion.div
        className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-1 pt-2 md:mt-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-20px' }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
        }}
      >
        <span className="mr-2 text-sm font-medium text-neutral-400">
          At any time
        </span>
        {controls.map((control) => (
          <motion.span
            key={control.label}
            variants={{
              hidden: { opacity: 0, y: 12 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
            }}
            className={`font-funneldisplay text-xl tracking-tight sm:text-2xl md:text-3xl ${control.colorClass}`}
          >
            {control.label}
          </motion.span>
        ))}
      </motion.div>
    </div>
  );
}
