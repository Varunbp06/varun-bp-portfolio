import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { EASE } from '../../lib/motion';
import { navItems, profile } from '../../data/profile';
import { useActiveSection, useBodyScrollLock, useMounted, useScrolled } from '../../lib/hooks';
import { cn, scrollToSection } from '../../lib/utils';
import Icon from '../ui/SocialIcon';

const ids = navItems.map((item) => item.id);
// PRT-08: the header keeps four primary links; the full list stays in the
// mobile menu, footer and command palette.
const PRIMARY_IDS = ['about', 'experience', 'projects', 'contact'];
const primaryItems = navItems.filter((item) => PRIMARY_IDS.includes(item.id));

interface NavbarProps {
  onOpenPalette: () => void;
}

export default function Navbar({ onOpenPalette }: NavbarProps) {
  const active = useActiveSection(ids);
  const scrolled = useScrolled(24);
  const mounted = useMounted();
  const [menuOpen, setMenuOpen] = useState(false);
  useBodyScrollLock(menuOpen);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const go = useCallback((id: string) => {
    setMenuOpen(false);
    scrollToSection(id);
  }, []);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="pointer-events-auto relative isolate mx-auto flex max-w-[1400px] items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-10"
        >
          <div
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute inset-0 -z-10 border-b transition-opacity duration-300 ease-out motion-reduce:transition-none',
              scrolled ? 'border-ink/10 opacity-100' : 'border-transparent opacity-0',
            )}
            style={{
              backgroundColor: 'rgba(244, 241, 232, 0.86)',
              backdropFilter: 'blur(18px)',
              WebkitBackdropFilter: 'blur(18px)',
            }}
          />

          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault();
              window.scrollTo({
                top: 0,
                behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
                  ? 'auto'
                  : 'smooth',
              });
            }}
            className="group flex min-h-[44px] items-center gap-3 py-1"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand font-display text-xs font-bold tracking-[-0.02em] text-paper transition-colors duration-300 group-hover:bg-brand-bright">
              VB
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-[15px] font-bold tracking-[-0.025em] text-ink">
                {profile.name}
              </span>
              <span className="mt-1.5 hidden font-mono text-[9px] uppercase tracking-[0.16em] text-ink/45 sm:block">
                Software Engineer · Bengaluru
              </span>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {primaryItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      go(item.id);
                    }}
                    aria-current={active === item.id ? 'true' : undefined}
                    className={cn(
                      'inline-flex min-h-[40px] items-center rounded-full px-3.5 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors duration-300',
                      active === item.id
                        ? 'bg-brand text-paper'
                        : 'text-ink/60 hover:bg-ink/[0.05] hover:text-ink',
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenPalette}
              className="hidden min-h-[40px] items-center gap-2 rounded-full border border-ink/[0.12] bg-paper-raised/60 px-3.5 text-[11px] uppercase tracking-[0.14em] text-ink/60 transition-colors duration-300 hover:border-ink/30 hover:text-ink sm:inline-flex"
              aria-label="Open command palette"
            >
              <Icon name="search" className="text-sm" />
              <span className="hidden 2xl:inline">Search</span>
              <kbd className="ml-1 hidden rounded border border-ink/15 px-1.5 py-0.5 font-mono text-[10px] text-ink/45 2xl:inline">
                ⌘K
              </kbd>
            </button>

            <a
              href={profile.resume}
              download={profile.resumeFileName}
              className="hidden min-h-[40px] items-center gap-2 rounded-full border border-ink/15 px-4 text-[11px] font-medium uppercase tracking-[0.14em] text-ink/75 transition-colors duration-300 hover:border-brand hover:bg-brand hover:text-paper xl:inline-flex"
            >
              <Icon name="download" className="text-sm" /> Résumé
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-ink/15 bg-paper-raised/70 px-4 text-[11px] font-medium uppercase tracking-[0.14em] text-ink/80 transition-colors duration-300 hover:border-brand hover:text-brand lg:hidden"
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
            >
              <Icon name="menu" className="text-base" />
              Menu
            </button>
          </div>
        </motion.div>
      </header>

      {mounted && menuOpen
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              className="fixed inset-0 z-[70] flex flex-col bg-paper text-ink"
            >
              <div className="flex items-center justify-between px-5 py-4">
                <span className="font-display text-[15px] font-bold tracking-[-0.025em]">
                  {profile.name}
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  autoFocus
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 text-ink/80 transition-colors hover:border-brand hover:text-brand"
                >
                  <Icon name="close" className="text-lg" />
                </button>
              </div>
              <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 pb-10">
                <ul className="flex flex-col border-t border-ink/10">
                  {navItems.map((item, index) => (
                    <li key={item.id} className="border-b border-ink/10">
                      <a
                        href={`#${item.id}`}
                        onClick={(event) => {
                          event.preventDefault();
                          go(item.id);
                        }}
                        className="flex min-h-[60px] items-center justify-between gap-4 py-3.5 font-display text-[1.75rem] font-semibold leading-none tracking-[-0.03em] text-ink transition-colors hover:text-brand"
                      >
                        <span>{item.label}</span>
                        <span className="flex items-center gap-3 font-mono text-[10px] font-medium tracking-[0.14em] text-ink/35">
                          {String(index + 1).padStart(2, '0')}
                          <Icon name="arrow-right" className="text-base text-ink/40" />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenPalette();
                    }}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 text-[11px] uppercase tracking-[0.14em] text-ink transition-colors hover:border-brand hover:text-brand"
                  >
                    <Icon name="search" /> Search
                  </button>
                  <a
                    href={profile.resume}
                    download={profile.resumeFileName}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-[11px] uppercase tracking-[0.14em] text-paper"
                  >
                    <Icon name="download" /> Résumé
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 text-[11px] uppercase tracking-[0.14em] text-ink transition-colors hover:border-brand hover:text-brand"
                  >
                    <Icon name="github" /> GitHub
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 text-[11px] uppercase tracking-[0.14em] text-ink transition-colors hover:border-brand hover:text-brand"
                  >
                    <Icon name="linkedin" /> LinkedIn
                  </a>
                </div>
                <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/45">
                  {profile.statusLine}
                </p>
              </nav>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
