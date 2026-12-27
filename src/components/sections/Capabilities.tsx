import { useState } from 'react';
import { motion } from 'framer-motion';
import { capabilities, capabilityDoors } from '../../data/capabilities';
import { cn } from '../../lib/utils';
import FadeIn from '../ui/FadeIn';
import Icon from '../ui/SocialIcon';
import SectionHeading from '../ui/SectionHeading';

export default function Capabilities() {
  const [activeId, setActiveId] = useState(capabilityDoors[0].id);
  const activeDoor = capabilityDoors.find((door) => door.id === activeId) ?? capabilityDoors[0];
  const activeCapabilities = capabilities.filter((capability) =>
    activeDoor.capabilityNumbers.includes(capability.number),
  );

  return (
    <section id="capabilities" className="relative bg-paper px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading
          eyebrow="03 / Capabilities"
          title={
            <>
              Five doors into the work<span className="text-brand">.</span>
            </>
          }
          subtitle="Open a door to see how the work is put together — from business systems and web platforms to backend services and AI agents."
        />

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          {capabilityDoors.map((door, index) => {
            const active = door.id === activeId;
            return (
              <FadeIn
                key={door.id}
                delay={index * 0.04}
                className={cn(index === capabilityDoors.length - 1 ? 'col-span-2 sm:col-span-1' : '')}
              >
                <button
                  type="button"
                  onClick={() => setActiveId(door.id)}
                  aria-pressed={active}
                  aria-controls="capability-detail"
                  className={cn(
                    'group flex h-full min-h-[215px] w-full flex-col items-start justify-between overflow-hidden rounded-t-[5.5rem] rounded-b-[1.25rem] border p-4 pb-5 pt-14 text-left sm:min-h-[255px] sm:p-5 sm:pb-6 sm:pt-16',
                    'transition-all duration-500 ease-editorial active:translate-y-px',
                    active
                      ? 'border-brand bg-brand text-paper shadow-[0_24px_44px_-28px_rgba(14,90,74,0.9)]'
                      : 'border-ink/[0.12] bg-paper-raised text-ink hover:-translate-y-1 hover:border-brand/40 hover:bg-paper-deep',
                  )}
                >
                  <span
                    className={cn(
                      'font-mono text-[11px] font-medium tracking-[0.16em]',
                      active ? 'text-paper/60' : 'text-ink/40',
                    )}
                  >
                    {door.number}
                  </span>

                  <span className="flex w-full flex-col items-start">
                    <span
                      className={cn(
                        'font-mono text-[9px] uppercase tracking-[0.14em]',
                        active ? 'text-paper/65' : 'text-ink/45',
                      )}
                    >
                      {door.kicker}
                    </span>
                    <span className="mt-2 block font-display text-[1.35rem] font-semibold leading-[1.04] tracking-[-0.03em] sm:text-[1.45rem]">
                      {door.title}
                    </span>
                    <span
                      className={cn(
                        'mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em]',
                        active ? 'text-paper/80' : 'text-brand',
                      )}
                    >
                      {active ? 'Open' : 'Explore'}
                      <Icon
                        name={active ? 'arrow-down' : 'arrow-right'}
                        className="text-sm transition-transform duration-300 group-hover:translate-x-0.5"
                      />
                    </span>
                  </span>
                </button>
              </FadeIn>
            );
          })}
        </div>

        <motion.div
          key={activeDoor.id}
          id="capability-detail"
          initial={{ y: 10 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-4 overflow-hidden rounded-[2rem] border border-ink/10 bg-paper-raised p-6 sm:mt-5 sm:p-10 lg:p-12"
        >
          <div
            className="pointer-events-none absolute right-0 top-0 h-52 w-52 rounded-bl-full bg-brand/[0.06]"
            aria-hidden="true"
          />
          <div className="relative grid gap-8 lg:grid-cols-[0.34fr_0.66fr] lg:gap-14">
            <div>
              <span className="label-xs">Door {activeDoor.number}</span>
              <h3 className="mt-3 font-display text-3xl font-bold leading-[1] tracking-[-0.04em] text-ink sm:text-4xl">
                {activeDoor.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/55">{activeDoor.kicker}</p>
              <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/40">
                {activeCapabilities.length}{' '}
                {activeCapabilities.length === 1 ? 'practice area' : 'practice areas'} inside
              </p>
            </div>

            <div className="flex flex-col border-t border-ink/10">
              {activeCapabilities.map((capability) => (
                <article
                  key={capability.number}
                  className="grid gap-3 border-b border-ink/10 py-6 last:border-b-0 last:pb-0 sm:grid-cols-[44px_1fr] sm:gap-5"
                >
                  <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-brand">
                    {capability.number}
                  </span>
                  <div>
                    <h4 className="font-display text-xl font-semibold leading-tight tracking-[-0.025em] text-ink sm:text-2xl">
                      {capability.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-ink/65 sm:text-[15px]">
                      {capability.description}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {capability.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-ink/10 bg-paper px-3 py-1.5 text-[11px] text-ink/60"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
