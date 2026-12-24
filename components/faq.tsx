"use client";

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { formatUsd, PRICING_USD } from '@/lib/pricing';

interface FAQ {
  question: string;
  answer: string;
}

/** The doubts people raise before they sign up, in the order they raise them. */
const FAQS: FAQ[] = [
  {
    question: 'Can I use the Claude or ChatGPT plan I already pay for?',
    answer: 'Yes. Connect Claude, ChatGPT, Gemini or Cursor and your agents run on that plan. You can also use API keys or buy Trooper credits, and mix them between agents.',
  },
  {
    question: 'How is this different from chatting with ChatGPT or Claude?',
    answer: 'A chat waits for you to ask the next question. In Trooper you hand over a job. Several agents can work on it, pass it between them and keep going while you do something else. You follow it all on one board.',
  },
  {
    question: 'What can I hand over on day one?',
    answer: 'Start with something small that you do every week: sorting the inbox, drafting support replies, updating the CRM or fixing a small bug. Agents can work in GitHub, Gmail, Slack and over 1,000 other apps, or use a browser when an app has no integration.',
  },
  {
    question: 'Will an agent do something without asking me?',
    answer: 'You choose which actions wait for a person. Refunds, customer emails and merges are good ones to start with. You can also pause an agent or take over its task at any time.',
  },
  {
    question: 'Do I need to know how to code?',
    answer: 'No. You write the task the way you’d explain it to a colleague. If you do code, you can read every change before it’s merged.',
  },
  {
    question: 'What will it cost me?',
    answer: `${formatUsd(PRICING_USD.seatMonthly)} a person each month, with the first 7 days free. Agents don’t cost extra. The AI model is separate: use a plan you already pay for, your own API keys or Trooper credits. To run Trooper on your own machine instead, pay ${formatUsd(PRICING_USD.selfInstallLifetime)} once.`,
  },
  {
    question: 'Where does my data live?',
    answer: 'On your workspace’s own server if we host it, or on your computer if you install it yourself. The text an agent works on also goes to the AI model you pick.',
  },
  {
    question: 'What happens when I close my laptop?',
    answer: 'If we host your workspace, the agents keep working. If you installed Trooper on your own computer, they stop when it does.',
  },
];

const FAQCell: React.FC<FAQ> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative group h-fit rounded-xl bg-white shadow-xs ring-1 ring-black/5">
      <button
        className="w-full text-left px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-3 sm:gap-4"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <span className="flex-1 font-semibold text-neutral-800 text-[15px] sm:text-base leading-snug">
          {question}
        </span>
        {/* Was `[+]` / `[−]` in monospace — ASCII-art affordances belong in a
            terminal, not on a marketing page. */}
        <ChevronDown
          className={`mt-0.5 size-4 shrink-0 text-neutral-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-5 sm:px-6 sm:pb-6 text-sm leading-relaxed text-ink-muted">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/**
 * Padding and measure belong to the SectionShell wrapping this — it used to
 * re-declare `max-w-7xl mx-auto` inside the shell's own padded `max-w-7xl`,
 * so the block could never reach the width it asked for and sat 25px inside
 * every other section's rail.
 */
const FAQ: React.FC = () => (
  <div>
    <div className="max-w-2xl">
      <h2 className="h2-section">
        Before you sign up
      </h2>
      <p className="lede">
        Something else on your mind? Email{' '}
        <a
          href="mailto:vaibhav@troopermail.com"
          className="text-trooper hover:underline"
          target="_blank"
          rel="noopener"
        >
          vaibhav@troopermail.com
        </a>
        .
      </p>
    </div>

    {/* Cards with a real gap — see the note in HowItWorksSteps on why the
        `gap-px` hairline table is gone. */}
    <div className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-2">
      {FAQS.map((faq) => (
        <FAQCell key={faq.question} question={faq.question} answer={faq.answer} />
      ))}
    </div>
  </div>
);

export default FAQ;
