import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

interface ContactButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  download?: string;
  external?: boolean;
  'aria-label'?: string;
}

/**
 * Primary CTA — a solid emerald pill with a quiet lift on hover and a tactile
 * press. Kept intentionally simple so it reads as part of the editorial system.
 */
export default function ContactButton({
  children,
  href,
  onClick,
  className,
  type = 'button',
  disabled,
  download,
  external,
  ...rest
}: ContactButtonProps) {
  const classes = cn(
    'group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5',
    'text-[11px] font-semibold uppercase tracking-[0.18em] text-paper',
    'shadow-[0_14px_30px_-16px_rgba(14,90,74,0.8)]',
    'transition-all duration-300 ease-editorial',
    'hover:-translate-y-0.5 hover:bg-brand-bright active:translate-y-0 active:scale-[0.99]',
    'disabled:cursor-wait disabled:opacity-70 disabled:hover:translate-y-0',
    className,
  );

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        download={download}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes} {...rest}>
      {children}
    </button>
  );
}
