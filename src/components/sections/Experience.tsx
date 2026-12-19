import { experience } from '../../data/experience';
import FadeIn from '../ui/FadeIn';
import SectionHeading from '../ui/SectionHeading';

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading
          eyebrow="Experience"
          title={
            <>
              Experience<span className="text-white/25">.</span>
            </>
          }
          subtitle="Current role and professional focus."
        />

        <ol className="mt-12 flex flex-col gap-8 border-l border-white/10 pl-6 sm:pl-8">
          {experience.map((entry, index) => (
            <FadeIn
              key={`${entry.company}-${entry.role}`}
              delay={index * 0.05}
              as="li"
              className="relative flex flex-col gap-3"
            >
              <span
                className="absolute -left-[31px] top-2 h-2.5 w-2.5 rounded-full bg-[#bbccd7] sm:-left-[39px]"
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-center gap-3">
                <span className="label-xs">{entry.period}</span>
                {entry.current ? (
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-emerald-300">
                    Current
                  </span>
                ) : null}
              </div>
              <h3 className="text-xl font-semibold leading-tight tracking-tight text-white sm:text-2xl">
                {entry.role}
              </h3>
              <p className="text-sm text-white/60">
                {entry.company} · {entry.location}
              </p>
              <p className="max-w-3xl text-sm leading-relaxed text-white/55 sm:text-base">
                {entry.summary}
              </p>
              <ul className="mt-1 flex flex-wrap gap-1.5">
                {entry.focus.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-white/10 bg-white/[0.02] px-2.5 py-1 text-[11px] text-white/45"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </FadeIn>
          ))}
        </ol>
      </div>
    </section>
  );
}
