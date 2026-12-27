import { achievements } from '../../data/achievements';
import { cn } from '../../lib/utils';
import FadeIn from '../ui/FadeIn';
import Icon from '../ui/SocialIcon';
import SectionHeading from '../ui/SectionHeading';

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="relative border-t border-ink/[0.06] bg-paper-deep px-4 py-24 sm:px-6 lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading
          eyebrow="08 / Recognition"
          title={
            <>
              Achievements<span className="text-brand">.</span>
            </>
          }
          subtitle="Presentations and events where the work was put in front of an audience."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:gap-7">
          {achievements.map((achievement, index) => {
            const featured = index === 0;
            return (
              <FadeIn
                key={achievement.title}
                delay={index * 0.06}
                className={cn(
                  'flex flex-col gap-6 rounded-[2rem] border p-6 sm:p-8 lg:p-10',
                  featured
                    ? 'border-brand bg-brand text-paper'
                    : 'border-ink/10 bg-paper-raised text-ink lg:mt-14',
                )}
              >
                <div className="flex items-center justify-between gap-4">
                  <span
                    className={cn(
                      'font-mono text-[11px] font-medium uppercase tracking-[0.14em]',
                      featured ? 'text-paper/65' : 'text-brand',
                    )}
                  >
                    {achievement.year}
                  </span>
                  <Icon
                    name="spark"
                    className={cn(
                      'text-xl',
                      featured ? 'text-[#E7B573]' : 'text-brand/50',
                    )}
                  />
                </div>

                <div>
                  <p
                    className={cn(
                      'font-mono text-[10px] uppercase tracking-[0.16em]',
                      featured ? 'text-paper/55' : 'text-ink/40',
                    )}
                  >
                    {achievement.event}
                  </p>
                  <h3 className="mt-4 font-display text-3xl font-semibold leading-[1.04] tracking-[-0.04em] sm:text-4xl">
                    {achievement.title}
                  </h3>
                </div>

                <p
                  className={cn(
                    'mt-auto text-sm leading-relaxed sm:text-[15px]',
                    featured ? 'text-paper/75' : 'text-ink/60',
                  )}
                >
                  {achievement.description}
                </p>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
