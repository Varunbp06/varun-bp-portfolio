import { navItems, profile, socials } from '../../data/profile';
import { scrollBehavior, scrollToSection } from '../../lib/utils';
import Icon from '../ui/SocialIcon';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="footer"
      className="relative border-t border-paper/10 bg-night px-4 pb-28 pt-12 text-paper sm:px-6 lg:px-10"
    >
      <div className="mx-auto flex max-w-[1400px] flex-col gap-10">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:gap-16">
          <div className="max-w-md">
            <p className="font-display text-3xl font-bold leading-none tracking-[-0.04em] text-paper sm:text-4xl">
              {profile.name}
              <span className="text-accent">.</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-paper/55">{profile.title}</p>
            <p className="mt-4 text-xs leading-relaxed text-paper/40">
              {profile.location} · {profile.statusLine}
            </p>
          </div>

          <div className="flex flex-wrap gap-10 sm:gap-16 lg:justify-end">
            <nav aria-label="Footer sections">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent/85">
                Sections
              </p>
              <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-1.5">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(event) => {
                        event.preventDefault();
                        scrollToSection(item.id);
                      }}
                      className="inline-block py-1 text-sm text-paper/55 transition-colors hover:text-accent"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent/85">
                Elsewhere
              </p>
              <ul className="mt-4 flex flex-col gap-1.5">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target={social.href.startsWith('mailto') ? undefined : '_blank'}
                      rel={social.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                      className="inline-flex items-center gap-2 py-1 text-sm text-paper/55 transition-colors hover:text-accent"
                    >
                      <Icon name={social.icon} className="text-sm" />
                      {social.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={profile.resume}
                    download={profile.resumeFileName}
                    className="inline-flex items-center gap-2 py-1 text-sm text-paper/55 transition-colors hover:text-accent"
                  >
                    <Icon name="download" className="text-sm" /> Resume
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-paper/10 pt-6 text-xs text-paper/35 sm:flex-row sm:items-center">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: scrollBehavior() })}
            className="inline-flex min-h-[44px] items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-paper/55 transition-colors hover:text-accent"
          >
            <Icon name="arrow-up" /> Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
