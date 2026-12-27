import type { Project } from '../../data/types';
import { cn } from '../../lib/utils';

/**
 * Project visual: real screenshot inside a quiet browser frame when one is
 * available; otherwise a branded composition built from project data.
 */
export default function ProjectVisual({ project }: { project: Project }) {
  const words = project.title.split(' ');
  const host = project.live
    ? project.live.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : project.title.toLowerCase().replace(/\s+/g, '-');

  if (project.images.length > 0) {
    return (
      <figure className="relative m-0 flex h-full min-h-[240px] w-full items-center justify-center overflow-hidden rounded-[1.5rem] border border-paper/[0.12] bg-[#0A1310] p-3 sm:p-4">
        <div className="flex h-full w-full flex-col overflow-hidden rounded-[0.9rem] border border-paper/10 bg-night shadow-[0_24px_50px_-30px_rgba(0,0,0,0.8)]">
          <div className="flex items-center gap-1.5 border-b border-paper/10 px-3 py-2.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-paper/20" />
            <span className="h-2 w-2 rounded-full bg-paper/15" />
            <span className="h-2 w-2 rounded-full bg-paper/10" />
            <span className="ml-2 min-w-0 flex-1 truncate rounded-full bg-paper/[0.06] px-3 py-1 text-center font-mono text-[9px] tracking-[0.04em] text-paper/40">
              {host}
            </span>
          </div>
          <div className="relative min-h-0 flex-1 overflow-hidden bg-paper/5">
            <img
              src={project.images[0]}
              alt={`${project.title} live interface screenshot`}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          </div>
        </div>
      </figure>
    );
  }

  return (
    <div className="grid h-full min-h-[240px] grid-cols-2 gap-3">
      <div className="flex min-h-0 flex-col gap-3">
        <div
          className={cn(
            'relative flex flex-1 flex-col justify-between overflow-hidden rounded-[1.25rem] border border-paper/10 bg-gradient-to-br p-5',
            project.accent,
          )}
        >
          <span className="label-xs text-paper">{project.category}</span>
          <p className="font-display text-xl font-semibold leading-tight tracking-[-0.02em] text-paper/90">
            {words.map((word, index) => (
              <span key={`${word}-${index}`} className="block">
                {word}
              </span>
            ))}
          </p>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper/45">
            {project.year}
          </span>
        </div>

        <div className="relative flex-1 overflow-hidden rounded-[1.25rem] border border-paper/10 bg-paper/[0.04] p-5">
          <span className="label-xs text-paper">Pipeline</span>
          <ol className="mt-3 flex flex-col gap-2">
            {project.flow.slice(0, 4).map((step, index) => (
              <li
                key={step}
                className="flex items-start gap-2 text-[11px] leading-snug text-paper/60"
              >
                <span className="mt-0.5 font-mono text-[10px] text-paper/30">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div
        className={cn(
          'relative flex flex-col items-center justify-center overflow-hidden rounded-[1.25rem] border border-paper/10 bg-gradient-to-b p-5',
          project.accent,
        )}
      >
        <div
          className="absolute inset-0 opacity-25"
          aria-hidden="true"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)',
            backgroundSize: '42px 42px',
          }}
        />
        <span className="relative font-display text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-none tracking-[-0.05em] text-paper/85">
          {words
            .map((word) => word[0])
            .join('')
            .slice(0, 3)}
        </span>
        <span className="relative mt-3 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-paper/45">
          {project.status}
        </span>
      </div>
    </div>
  );
}
