import { useState } from 'react';
import { skillGroups } from '../../data/skills';
import { cn } from '../../lib/utils';
import FadeIn from '../ui/FadeIn';
import SectionHeading from '../ui/SectionHeading';

export default function Skills() {
  const [traced, setTraced] = useState<string | null>(null);

  const tracedGroups = traced
    ? skillGroups.filter((group) => group.items.includes(traced)).length
    : 0;

  return (
    <section id="skills" className="relative bg-paper px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="05 / Toolkit"
              title={
                <>
                  Skills<span className="text-brand">.</span>
                </>
              }
              subtitle="Select any skill to trace where it is used across the stack."
            />
            <p
              aria-live="polite"
              className="mt-6 min-h-[2.5rem] max-w-sm border-l-2 border-brand/40 pl-4 text-xs leading-relaxed text-ink/55"
            >
              {traced ? (
                <>
                  Tracing <span className="font-medium text-brand">{traced}</span> — found in{' '}
                  {tracedGroups} {tracedGroups === 1 ? 'group' : 'groups'}. Select again to clear.
                </>
              ) : (
                'Choose a skill chip to see which parts of the stack it belongs to.'
              )}
            </p>
          </div>

          <div className="border-t border-ink/[0.12]">
            {skillGroups.map((group, index) => {
              const contains = traced ? group.items.includes(traced) : false;
              const dimmed = Boolean(traced) && !contains;

              return (
                <FadeIn
                  key={group.category}
                  delay={(index % 3) * 0.04}
                  className={cn(
                    'border-b border-ink/10 py-6 transition-opacity duration-300',
                    dimmed ? 'opacity-35' : 'opacity-100',
                  )}
                >
                  <div className="grid gap-3 sm:grid-cols-[40px_1fr] sm:gap-6">
                    <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-brand">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h3
                          className={cn(
                            'font-display text-xl font-semibold leading-tight tracking-[-0.03em] sm:text-2xl',
                            contains ? 'text-brand' : 'text-ink',
                          )}
                        >
                          {group.category}
                        </h3>
                        {contains ? (
                          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-brand">
                            In this group
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink/55">{group.summary}</p>
                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {group.items.map((item) => {
                          const active = traced === item;
                          const related = Boolean(traced) && contains && !active;
                          return (
                            <li key={item}>
                              <button
                                type="button"
                                aria-pressed={active}
                                onClick={() => setTraced(active ? null : item)}
                                title={
                                  active
                                    ? `${item} — selected, select again to clear`
                                    : `Trace ${item} across groups`
                                }
                                className={cn(
                                  'min-h-[30px] rounded-full border px-3 py-1.5 text-xs transition-colors duration-300',
                                  active
                                    ? 'border-brand bg-brand text-paper'
                                    : related
                                      ? 'border-brand/35 bg-brand/[0.06] text-brand'
                                      : 'border-ink/[0.12] bg-paper-raised text-ink/65 hover:border-brand/40 hover:text-brand',
                                )}
                              >
                                {item}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
