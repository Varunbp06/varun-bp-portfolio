import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';
import FadeIn from './FadeIn';

interface SectionHeadingProps {
  /** Small uppercase label above the title. */
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  align?: 'left' | 'center';
  /** Background the heading sits on. */
  theme?: 'paper' | 'ink';
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  theme = 'paper',
  className,
}: SectionHeadingProps) {
  const onInk = theme === 'ink';

  return (
    <FadeIn
      className={cn(
        'flex flex-col gap-4',
        align === 'center' ? 'items-center text-center' : 'items-start',
        onInk ? 'text-paper' : 'text-ink',
        className,
      )}
    >
      <span className="label-xs">{eyebrow}</span>
      <h2 className="font-display text-[2.35rem] font-bold leading-[0.98] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {subtitle ? (
        <p
          className={cn(
            'max-w-2xl text-sm leading-relaxed sm:text-base',
            onInk ? 'text-paper/65' : 'text-ink/65',
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </FadeIn>
  );
}
