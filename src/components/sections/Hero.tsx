import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { heroFacts, profile } from '../../data/profile';
import { EASE } from '../../lib/motion';
import { prefersReducedMotion } from '../../lib/utils';
import ContactButton from '../ui/ContactButton';
import Icon from '../ui/SocialIcon';

const firstSentence =
  'I build practical web systems with ERPNext, Frappe and WordPress, and explore Agentic AI through shipped projects.';

const facts = [
  { label: 'Based in', value: profile.location },
  { label: 'Education', value: heroFacts[0] },
  { label: 'Focus', value: profile.focus },
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const timer = window.setInterval(
      () => setRoleIndex((index) => (index + 1) % profile.roles.length),
      2800,
    );
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-paper px-4 pb-16 pt-24 sm:px-6 sm:pt-28 lg:px-10 lg:pb-14 lg:pt-28"
    >
      {/* Warm editorial backdrop */}
      <div
        className="pointer-events-none absolute inset-0 paper-grid opacity-70"
        aria-hidden="true"
        style={{
          maskImage: 'linear-gradient(to bottom, black 0%, rgba(0,0,0,0.35) 62%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, black 0%, rgba(0,0,0,0.35) 62%, transparent 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute -right-48 top-24 h-[34rem] w-[34rem] rounded-full bg-brand/[0.07] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 left-8 hidden h-24 w-24 rounded-full border border-brand/15 lg:block"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-[1400px] items-center gap-12 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)] lg:gap-14 xl:gap-20">
        {/* ---------------- Portrait placeholder ---------------- */}
        <motion.div
          initial={{ y: 24 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
          data-hero-portrait
          className="order-2 mx-auto w-full max-w-[300px] pt-3 sm:max-w-[340px] lg:order-1 lg:mx-0 lg:max-w-[460px] lg:pt-0"
        >
          <div className="relative w-full">
            <div
              className="absolute -left-3 bottom-[-16px] right-8 top-10 rounded-t-[9rem] rounded-b-[2rem] border border-brand/20 bg-brand/[0.08] sm:-left-5 sm:right-14"
              aria-hidden="true"
            />
            <figure className="relative m-0">
              <div
                role="img"
                aria-label="Portrait placeholder — photograph to be added"
                data-portrait-frame
                className="relative aspect-[4/5] overflow-hidden rounded-t-[9rem] rounded-b-[2rem] border border-ink/15 bg-paper-deep shadow-[0_30px_60px_-32px_rgba(16,26,23,0.35)]"
              >
                <div className="paper-grain absolute inset-0 opacity-40" aria-hidden="true" />
                <div
                  className="absolute inset-5 rounded-t-[7.5rem] rounded-b-[1.5rem] border border-brand/20"
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-8 rounded-t-[7rem] rounded-b-[1.25rem] border border-dashed border-ink/[0.12]"
                  aria-hidden="true"
                />
                <span
                  className="absolute left-8 top-24 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-brand"
                  aria-hidden="true"
                >
                  Portrait
                </span>
                <span
                  className="absolute right-8 top-24 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-ink/40"
                  aria-hidden="true"
                >
                  01
                </span>
                <span
                  className="absolute bottom-16 left-8 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-ink/45"
                  aria-hidden="true"
                >
                  4 : 5
                </span>
                <span
                  className="absolute left-1/2 top-1/2 h-px w-8 -translate-x-1/2 -translate-y-1/2 bg-brand/35"
                  aria-hidden="true"
                />
                <span
                  className="absolute left-1/2 top-1/2 h-8 w-px -translate-x-1/2 -translate-y-1/2 bg-brand/35"
                  aria-hidden="true"
                />
              </div>
              <figcaption className="absolute -bottom-5 right-2 flex items-center gap-3 rounded-2xl border border-ink/10 bg-paper-raised px-4 py-3 shadow-[0_16px_36px_-22px_rgba(16,26,23,0.55)] sm:right-5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand font-display text-[10px] font-bold text-paper">
                  VB
                </span>
                <span className="flex flex-col leading-none">
                  <span className="font-display text-sm font-semibold tracking-[-0.02em] text-ink">
                    {profile.name}
                  </span>
                  <span className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/50">
                    Bengaluru · India
                  </span>
                </span>
              </figcaption>
            </figure>
          </div>
        </motion.div>

        {/* ---------------- Copy ---------------- */}
        <div data-hero-copy className="order-1 flex flex-col items-start lg:order-2">
          <motion.div
            initial={{ y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, delay: 0.05, ease: EASE }}
            className="flex flex-wrap items-center gap-x-4 gap-y-2"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/[0.06] px-3 py-1.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand" />
              </span>
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-brand">
                {profile.statusLine}
              </span>
            </span>
            <span className="label-xs">{profile.location}</span>
          </motion.div>

          <motion.p
            initial={{ y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
            className="mt-7 font-mono text-[11px] uppercase tracking-[0.22em] text-ink/50"
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: EASE }}
            className="mt-2 font-display text-[clamp(3.8rem,8.6vw,8.5rem)] font-bold leading-[0.82] tracking-[-0.055em] text-ink"
          >
            <span className="block">Varun</span>{' '}
            <span className="block">
              B P<span className="text-brand">.</span>
            </span>
          </motion.h1>

          <motion.div
            initial={{ y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: EASE }}
            className="mt-5 flex min-h-[2.2em] items-center overflow-hidden"
          >
            <span className="mr-3 hidden h-px w-8 bg-ink/25 sm:block" aria-hidden="true" />
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={profile.roles[roleIndex]}
                initial={{ y: 12 }}
                animate={{ y: 0 }}
                exit={{ y: -12 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="text-xl font-medium tracking-[-0.02em] text-ink/80 sm:text-2xl lg:text-[1.7rem]"
              >
                {profile.roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          <motion.p
            initial={{ y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: EASE }}
            className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink/65 sm:text-base"
          >
            {firstSentence}
          </motion.p>

          <motion.div
            initial={{ y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.55, delay: 0.38, ease: EASE }}
            className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-3"
          >
            <ContactButton href="#contact">
              Start a conversation <Icon name="arrow-right" className="text-sm" />
            </ContactButton>
            <a
              href="#projects"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-ink/20 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/80 transition-colors duration-300 hover:border-brand hover:bg-brand hover:text-paper"
            >
              View work <Icon name="arrow-down" className="text-sm" />
            </a>
            <a
              href={profile.resume}
              download={profile.resumeFileName}
              className="inline-flex min-h-[44px] items-center gap-2 px-1 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-ink/60 underline decoration-ink/25 underline-offset-[6px] transition-colors hover:text-brand hover:decoration-brand"
            >
              <Icon name="download" className="text-sm" /> Résumé
            </a>
            <div className="flex items-center gap-1.5">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 text-lg text-ink/65 transition-colors hover:border-brand hover:bg-brand hover:text-paper"
              >
                <Icon name="github" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 text-lg text-ink/65 transition-colors hover:border-brand hover:bg-brand hover:text-paper"
              >
                <Icon name="linkedin" />
              </a>
            </div>
          </motion.div>

          <dl className="mt-9 grid w-full grid-cols-1 gap-5 border-t border-ink/10 pt-6 sm:grid-cols-3 sm:gap-4">
            {facts.map((fact, index) => (
              <motion.div
                key={fact.label}
                initial={{ y: 10 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.45, delay: 0.44 + index * 0.05, ease: EASE }}
                className="min-w-0"
              >
                <dt className="label-xs">{fact.label}</dt>
                <dd className="mt-1.5 text-sm leading-snug text-ink/75">{fact.value}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
