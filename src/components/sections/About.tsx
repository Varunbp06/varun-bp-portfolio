import { heroFacts, profile, stats } from '../../data/profile';
import FadeIn from '../ui/FadeIn';
import Icon from '../ui/SocialIcon';
import SectionHeading from '../ui/SectionHeading';

const meta = [
  { label: 'Now', value: profile.statusLine },
  { label: 'Focus', value: profile.focus },
  { label: 'Education', value: heroFacts[0] },
  { label: 'Base', value: profile.location },
];

export default function About() {
  return (
    <section id="about" className="relative bg-paper px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading
          eyebrow="01 / About"
          title={
            <>
              About<span className="text-brand">.</span>
            </>
          }
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
          <FadeIn className="flex flex-col items-start">
            <span
              aria-hidden="true"
              className="font-display text-[7rem] leading-[0.6] text-brand/20"
            >
              &ldquo;
            </span>
            <blockquote className="mt-2 font-display text-[1.8rem] font-medium leading-[1.18] tracking-[-0.035em] text-ink sm:text-[2.15rem]">
              {profile.quote}
            </blockquote>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={profile.resume}
                download={profile.resumeFileName}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-ink/80 transition-colors duration-300 hover:border-brand hover:bg-brand hover:text-paper"
              >
                <Icon name="download" /> Download résumé
              </a>
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-3 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-ink/60 transition-colors duration-300 hover:text-brand"
              >
                See selected work <Icon name="arrow-right" />
              </a>
            </div>
          </FadeIn>

          <div className="flex flex-col gap-7">
            <FadeIn>
              <p className="text-lg leading-[1.7] text-ink/80 sm:text-xl">{profile.summary}</p>
            </FadeIn>
            <FadeIn delay={0.06}>
              <p className="text-[15px] leading-[1.8] text-ink/60 sm:text-base">
                {profile.summaryDeep}
              </p>
            </FadeIn>
            <FadeIn delay={0.1}>
              <dl className="grid gap-x-8 gap-y-5 border-t border-ink/10 pt-7 sm:grid-cols-2">
                {meta.map((item) => (
                  <div key={item.label} className="min-w-0">
                    <dt className="label-xs">{item.label}</dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-ink/75">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </FadeIn>
          </div>
        </div>

        <div className="mt-16 grid border-y border-ink/10 sm:grid-cols-3 sm:divide-x sm:divide-ink/10">
          {stats.map((stat, index) => (
            <FadeIn
              key={stat.label}
              delay={index * 0.06}
              className="flex flex-col items-start py-7 sm:px-8 sm:py-9 sm:first:pl-0 sm:last:pr-0"
            >
              <p className="font-display text-6xl font-bold leading-none tracking-[-0.05em] text-ink lg:text-7xl">
                {stat.value}
                <span className="text-brand">.</span>
              </p>
              <p className="mt-4 text-sm font-medium text-ink">{stat.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-ink/50">{stat.description}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
