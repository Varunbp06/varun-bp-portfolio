import { experience } from '../../data/experience';
import FadeIn from '../ui/FadeIn';
import Icon from '../ui/SocialIcon';
import SectionHeading from '../ui/SectionHeading';

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative border-y border-ink/[0.06] bg-paper-deep px-4 py-24 sm:px-6 lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading
          eyebrow="02 / Experience"
          title={
            <>
              Experience<span className="text-brand">.</span>
            </>
          }
          subtitle="Current role and professional focus."
        />

        <ol className="mt-12 flex flex-col gap-6">
          {experience.map((entry, index) => (
            <FadeIn
              key={`${entry.company}-${entry.role}`}
              delay={index * 0.05}
              as="li"
              className="relative overflow-hidden rounded-[2rem] bg-night px-6 py-8 text-paper sm:px-10 sm:py-10 lg:px-12 lg:py-12"
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.16]"
                aria-hidden="true"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(244,241,232,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(244,241,232,0.12) 1px, transparent 1px)',
                  backgroundSize: '88px 88px',
                }}
              />
              <div className="relative grid gap-9 lg:grid-cols-[0.42fr_0.58fr] lg:gap-14">
                <div className="flex flex-col items-start">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    {entry.current ? (
                      <span className="inline-flex items-center gap-2 rounded-full border border-accent/35 bg-accent/10 px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-accent">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                        Current role
                      </span>
                    ) : null}
                    <span className="label-xs text-paper">{entry.period}</span>
                  </div>

                  <h3 className="mt-6 font-display text-4xl font-bold leading-[0.96] tracking-[-0.04em] text-paper sm:text-5xl lg:text-6xl">
                    {entry.role}
                  </h3>
                  <p className="mt-4 text-lg font-medium text-paper/90">{entry.company}</p>
                  <p className="mt-1 flex items-start gap-2 text-sm leading-relaxed text-paper/55">
                    <Icon name="pin" className="mt-0.5 shrink-0 text-sm" />
                    {entry.location}
                  </p>
                </div>

                <div className="flex flex-col">
                  <p className="text-base leading-[1.75] text-paper/[0.78] sm:text-lg">{entry.summary}</p>

                  <div className="mt-8">
                    <p className="label-xs text-paper">Focus areas</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {entry.focus.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-paper/15 bg-paper/[0.05] px-3 py-1.5 text-xs text-paper/75"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-paper/[0.12] pt-6">
                    <a
                      href="#capabilities"
                      className="inline-flex min-h-[44px] items-center gap-2 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-paper/70 transition-colors hover:text-accent"
                    >
                      How I work <Icon name="arrow-down" className="text-sm" />
                    </a>
                    <a
                      href="#projects"
                      className="inline-flex min-h-[44px] items-center gap-2 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-paper/70 transition-colors hover:text-accent"
                    >
                      Selected projects <Icon name="arrow-right" className="text-sm" />
                    </a>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </ol>
      </div>
    </section>
  );
}
