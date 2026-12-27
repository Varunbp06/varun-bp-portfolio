import { education } from '../../data/education';
import { languages } from '../../data/profile';
import FadeIn from '../ui/FadeIn';
import SectionHeading from '../ui/SectionHeading';

export default function Education() {
  return (
    <section
      id="education"
      className="relative border-y border-ink/[0.06] bg-paper-deep px-4 py-24 sm:px-6 lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading
          eyebrow="06 / Academic background"
          title={
            <>
              Education<span className="text-brand">.</span>
            </>
          }
          subtitle="Formal computer-science foundation, from school through to a B.E. in AI & Data Science."
        />

        <ol className="mt-12 border-t border-ink/[0.12]">
          {education.map((entry, index) => (
            <FadeIn
              key={entry.institution}
              delay={index * 0.05}
              as="li"
              className="grid gap-5 border-b border-ink/[0.12] py-8 md:grid-cols-[150px_minmax(0,1fr)_auto] md:gap-8 lg:py-10"
            >
              <div>
                <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-brand">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p className="label-xs mt-2">{entry.years}</p>
              </div>

              <div className="min-w-0">
                <h3 className="font-display text-2xl font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-3xl">
                  {entry.qualification}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">
                  {entry.institution} · {entry.detail}
                </p>
                {entry.coursework.length ? (
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {entry.coursework.map((course) => (
                      <li
                        key={course}
                        className="rounded-full border border-ink/10 bg-paper/70 px-3 py-1.5 text-[11px] text-ink/55"
                      >
                        {course}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>

              <div className="md:pt-0.5 md:text-right">
                <span className="inline-flex rounded-full border border-brand/20 bg-brand/[0.06] px-4 py-2 text-xs font-medium text-brand">
                  {entry.score}
                </span>
              </div>
            </FadeIn>
          ))}
        </ol>

        <FadeIn className="mt-12">
          <p className="label-xs">Languages</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {languages.map((language) => (
              <li
                key={language.name}
                className="rounded-full border border-ink/[0.12] bg-paper/60 px-4 py-2 text-xs text-ink/60"
              >
                <span className="font-medium text-ink/85">{language.name}</span> · {language.level}
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </section>
  );
}
