import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

interface ProjectButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  /** Rendered as a disabled-looking row when a project has no public link. */
  muted?: boolean;
  ariaLabel?: string;
  /** Surface the button sits on. */
  tone?: 'dark' | 'paper';
}

/**
 * Outline pill used for GitHub, live-demo and detail actions. Never rendered
 * with a placeholder destination — callers pass only verified URLs.
 */
export default function ProjectButton({
  children,
  href,
  onClick,
  className,
  muted = false,
  ariaLabel,
  tone = 'dark',
}: ProjectButtonProps) {
  const onPaper = tone === 'paper';

  const classes = cn(
    'inline-flex min-h-[42px] items-center gap-2 rounded-full border px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em]',
    'transition-all duration-300 ease-editorial active:translate-y-px',
    muted
      ? onPaper
        ? 'border-ink/10 text-ink/35'
        : 'border-paper/10 text-paper/35'
      : onPaper
        ? 'border-ink/20 text-ink/75 hover:border-brand hover:bg-brand hover:text-paper'
        : 'border-paper/20 text-paper/85 hover:border-paper/55 hover:bg-paper/10 hover:text-paper',
    className,
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={classes}
      aria-label={ariaLabel}
      disabled={!onClick}
    >
      {children}
    </button>
  );
}
