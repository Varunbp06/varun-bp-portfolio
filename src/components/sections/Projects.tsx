import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import type { Project } from '../../data/types';
import { archiveProjects, featuredProjects } from '../../data/projects';
import { useBodyScrollLock, useMediaQuery, useMounted } from '../../lib/hooks';
import { cn, prefersReducedMotion } from '../../lib/utils';
import FadeIn from '../ui/FadeIn';
import Icon from '../ui/SocialIcon';
import ProjectButton from '../ui/ProjectButton';
import SectionHeading from '../ui/SectionHeading';
import ProjectVisual from './ProjectVisual';

function TechChips({
  tech,
  limit,
  tone = 'dark',
}: {
  tech: string[];
  limit?: number;
  tone?: 'dark' | 'paper';
}) {
  const shown = limit ? tech.slice(0, limit) : tech;
  const onPaper = tone === 'paper';

  return (
    <ul className="flex flex-wrap gap-1.5">
      {shown.map((item) => (
        <li
          key={item}
          className={cn(
            'rounded-full border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em]',
            onPaper
              ? 'border-ink/10 bg-paper text-ink/55'
              : 'border-paper/[0.12] bg-paper/[0.04] text-paper/55',
          )}
        >
          {item}
        </li>
      ))}
      {limit && tech.length > limit ? (
        <li
          className={cn(
            'rounded-full border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em]',
            onPaper
              ? 'border-ink/10 text-ink/40'
              : 'border-paper/10 text-paper/35',
          )}
        >
          +{tech.length - limit}
        </li>
      ) : null}
    </ul>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useBodyScrollLock(true);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} details`}
      className="fixed inset-0 z-[80] overflow-y-auto px-4 py-10 sm:px-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="absolute inset-0 bg-night/80 backdrop-blur-sm" aria-hidden="true" />
      <div className="relative mx-auto max-w-3xl overflow-hidden rounded-[2rem] border border-ink/10 bg-paper text-ink shadow-[0_35px_90px_-25px_rgba(0,0,0,0.6)]">
        <div className="flex items-start justify-between gap-4 border-b border-ink/10 p-6 sm:p-8">
          <div className="min-w-0">
            <p className="label-xs">{project.category}</p>
            <h3 className="mt-2 font-display text-2xl font-bold leading-tight tracking-[-0.035em] text-ink sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-2 text-sm text-ink/55">
              {project.tagline} · {project.year}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            autoFocus
            aria-label="Close project details"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink/65 transition-colors hover:border-brand hover:bg-brand hover:text-paper"
          >
            <Icon name="close" />
          </button>
        </div>

        <div className="flex flex-col gap-7 p-6 sm:p-8">
          <p className="text-[15px] leading-relaxed text-ink/75 sm:text-base">
            {project.description}
          </p>

          {project.origin ? (
            <p className="rounded-2xl border border-ink/10 bg-paper-deep px-4 py-3 text-sm font-medium text-ink/70">
              {project.origin}
            </p>
          ) : null}

          {project.changes && project.changes.length > 0 ? (
            <div>
              <p className="label-xs">What I changed</p>
              <ul className="mt-3 flex flex-col gap-2.5">
                {project.changes.map((change) => (
                  <li key={change.commit} className="flex items-start gap-3 text-sm text-ink/70">
                    <code className="shrink-0 rounded bg-ink/[0.06] px-1.5 py-0.5 font-mono text-[11px] text-brand">
                      {change.commit}
                    </code>
                    <span>{change.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div>
            <p className="label-xs">Engineering highlights</p>
            <ul className="mt-3 flex flex-col gap-2.5">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-ink/70">
                  <Icon name="check" className="mt-1 shrink-0 text-brand" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label-xs">Architecture</p>
            <ol className="mt-3 flex flex-wrap gap-2">
              {project.flow.map((step, index) => (
                <li
                  key={step}
                  className="flex items-center gap-2 rounded-full border border-ink/10 bg-paper-raised px-3 py-1.5 text-[11px] text-ink/65"
                >
                  <span className="font-mono text-[10px] text-ink/35">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>

          <div>
            <p className="label-xs">Stack</p>
            <div className="mt-3">
              <TechChips tech={project.tech} tone="paper" />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-ink/10 pt-6">
            {project.github ? (
              <ProjectButton href={project.github} tone="paper">
                GitHub
              </ProjectButton>
            ) : null}
            {project.live ? (
              <ProjectButton href={project.live} tone="paper">
                Live demo <Icon name="external" className="text-xs" />
              </ProjectButton>
            ) : null}
            {project.repoNote ? (
              <span className="inline-flex min-h-[42px] items-center rounded-full border border-ink/10 px-4 py-2.5 text-[11px] uppercase tracking-[0.12em] text-ink/40">
                {project.repoNote}
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

interface CardProps {
  project: Project;
  index: number;
  total: number;
  stackDesktop: boolean;
  onOpen: (project: Project) => void;
}

function StackedCard({ project, index, total, stackDesktop, onOpen }: CardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'start start'],
  });
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, stackDesktop ? targetScale : 1]);

  return (
    <div
      ref={containerRef}
      className={cn(
        'relative flex items-center justify-center',
        stackDesktop && 'lg:sticky lg:top-0 lg:h-[96vh]',
      )}
    >
      <motion.article
        style={{ scale, top: stackDesktop ? index * 24 : 0 }}
        className="relative w-full max-w-[1400px] overflow-hidden rounded-[1.75rem] border border-paper/[0.12] bg-night-soft lg:min-h-[600px] lg:rounded-[2.25rem]"
      >
        <div className="grid h-full gap-7 p-6 sm:p-8 lg:grid-cols-[1.04fr_0.96fr] lg:gap-9 lg:p-10 xl:gap-12 xl:p-12">
          <div className="flex min-h-0 flex-col gap-4 lg:justify-center">
            <div className="flex items-center justify-between gap-4 border-b border-paper/10 pb-4">
              <div className="flex items-center gap-4">
                <span className="font-display text-4xl font-bold leading-none tracking-[-0.05em] text-paper/[0.18] sm:text-5xl">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <p className="label-xs text-paper">{project.category}</p>
                  <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-paper/40">
                    {project.year} · {project.status}
                  </p>
                </div>
              </div>
              <span className="h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            </div>

            <div>
              <h3 className="font-display text-3xl font-bold leading-[0.95] tracking-[-0.045em] text-paper sm:text-4xl xl:text-5xl">
                {project.title}
              </h3>
              <p className="mt-2.5 text-sm font-medium text-accent sm:text-base">
                {project.tagline}
              </p>
            </div>

            {project.origin ? (
              <p className="text-xs font-medium text-paper/55">{project.origin}</p>
            ) : null}

            <p className="max-w-xl text-sm leading-relaxed text-paper/65">
              {project.description}
            </p>

            {project.changes && project.changes.length > 0 ? (
              <div>
                <p className="label-xs text-paper">What I changed</p>
                <ul className="mt-2.5 flex flex-col gap-1.5">
                  {project.changes.slice(0, 2).map((change) => (
                    <li
                      key={change.commit}
                      className="flex items-start gap-2 text-xs leading-snug text-paper/[0.62]"
                    >
                      <code className="shrink-0 font-mono text-[10px] text-accent/90">
                        {change.commit}
                      </code>
                      <span>{change.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <TechChips tech={project.tech} limit={7} />

            <div className="mt-1 flex flex-wrap items-center gap-2.5">
              {project.github ? (
                <ProjectButton href={project.github} ariaLabel={`${project.title} on GitHub`}>
                  <Icon name="github" className="text-sm" /> GitHub
                </ProjectButton>
              ) : null}
              {project.live ? (
                <ProjectButton href={project.live} ariaLabel={`${project.title} live demo`}>
                  <Icon name="external" className="text-sm" /> Live demo
                </ProjectButton>
              ) : null}
              <ProjectButton onClick={() => onOpen(project)}>
                Technical detail <Icon name="arrow-right" className="text-sm" />
              </ProjectButton>
            </div>
          </div>

          <div className="min-h-0 lg:h-full">
            <div className="h-[240px] sm:h-[300px] lg:h-full lg:min-h-[340px]">
              <ProjectVisual project={project} />
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function Projects() {
  const [openProject, setOpenProject] = useState<Project | null>(null);
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const mounted = useMounted();
  const reduce = mounted && prefersReducedMotion();
  const stackDesktop = isDesktop && !reduce;

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-night px-4 py-24 text-paper sm:px-6 lg:px-10 lg:py-32"
    >
      <div
        className="pointer-events-none absolute -left-52 top-24 h-[30rem] w-[30rem] rounded-full bg-brand/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 top-0 h-full w-px bg-paper/[0.06]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1400px]">
        <SectionHeading
          theme="ink"
          eyebrow="04 / Selected work"
          title={
            <>
              Featured projects<span className="text-accent">.</span>
            </>
          }
          subtitle="Three open-source AI projects I run, secure and ship. Each card shows the original project, its licence and what I changed."
        />
      </div>

      <div className="relative mx-auto mt-12 flex max-w-[1400px] flex-col gap-6 lg:gap-0">
        {featuredProjects.map((project, index) => (
          <StackedCard
            key={project.id}
            project={project}
            index={index}
            total={featuredProjects.length}
            stackDesktop={stackDesktop}
            onOpen={setOpenProject}
          />
        ))}
      </div>

      {/* ---------------- Archive ---------------- */}
      <div className="relative mx-auto mt-24 max-w-[1400px]">
        <SectionHeading
          theme="ink"
          eyebrow="Also in the archive"
          title={
            <>
              Other projects<span className="text-accent">.</span>
            </>
          }
          subtitle="Earlier full-stack builds and college research — kept here rather than folded into the featured set."
        />

        <div className="mt-10 grid gap-x-12 border-b border-paper/[0.12] lg:grid-cols-2">
          {archiveProjects.map((project, index) => (
            <FadeIn
              key={project.id}
              delay={(index % 2) * 0.05}
              className="flex flex-col gap-4 border-t border-paper/[0.12] py-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex min-w-0 gap-3 sm:gap-4">
                  <span className="mt-0.5 font-mono text-[10px] tracking-[0.12em] text-paper/30">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <p className="label-xs text-paper">{project.category}</p>
                    <h3 className="mt-2 font-display text-xl font-semibold leading-tight tracking-[-0.03em] text-paper sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-paper/55">{project.tagline}</p>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-[10px] tracking-[0.12em] text-paper/35">
                  {project.year}
                </span>
              </div>

              <div className="flex flex-col gap-4 sm:pl-8">
                <TechChips tech={project.tech} limit={4} />
                <div className="flex flex-wrap items-center gap-3">
                  <ProjectButton onClick={() => setOpenProject(project)}>
                    Details <Icon name="arrow-right" className="text-xs" />
                  </ProjectButton>
                  {project.repoNote ? (
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-paper/35">
                      {project.repoNote}
                    </span>
                  ) : null}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      {openProject ? (
        <ProjectModal project={openProject} onClose={() => setOpenProject(null)} />
      ) : null}
    </section>
  );
}
