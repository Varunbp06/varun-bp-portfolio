import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { certifications, credentialCounts, credentialStatuses } from '../../data/certifications';
import type { Certification, CredentialStatus } from '../../data/types';
import { useBodyScrollLock } from '../../lib/hooks';
import { cn } from '../../lib/utils';
import FadeIn from '../ui/FadeIn';
import Icon from '../ui/SocialIcon';
import SectionHeading from '../ui/SectionHeading';

type Filter = (typeof credentialStatuses)[number];

const statusStyles: Record<CredentialStatus, string> = {
  earned: 'border-brand/25 bg-brand/[0.07] text-brand',
  completed: 'border-ink/20 bg-ink/[0.05] text-ink/75',
  open: 'border-ink/15 bg-transparent text-ink/55',
};

const statusLabels: Record<CredentialStatus, string> = {
  earned: 'Certificate in hand',
  completed: 'Resume-verified course',
  open: 'Preview — next step',
};

const statusForFilter: Record<Exclude<Filter, 'All'>, CredentialStatus> = {
  Earned: 'earned',
  Completed: 'completed',
  'Next up': 'open',
};

function isFilterMatch(entry: Certification, filter: Filter): boolean {
  if (filter === 'All') return true;
  return entry.status === statusForFilter[filter];
}

function CredentialModal({ entry, onClose }: { entry: Certification; onClose: () => void }) {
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
      aria-label={`${entry.title} credential`}
      className="fixed inset-0 z-[80] overflow-y-auto px-4 py-10 sm:px-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="absolute inset-0 bg-night/80 backdrop-blur-sm" aria-hidden="true" />
      <div className="relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] border border-ink/10 bg-paper text-ink shadow-[0_35px_90px_-25px_rgba(0,0,0,0.6)]">
        <div className="flex items-start justify-between gap-4 border-b border-ink/10 p-6 sm:p-8">
          <div className="min-w-0">
            <span
              className={cn(
                'inline-flex rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em]',
                statusStyles[entry.status],
              )}
            >
              {statusLabels[entry.status]}
            </span>
            <h3 className="mt-3 font-display text-2xl font-bold leading-tight tracking-[-0.035em] text-ink sm:text-3xl">
              {entry.title}
            </h3>
            <p className="mt-2 text-sm text-ink/55">
              {entry.issuer} · {entry.dateLabel ?? entry.year} · {entry.level}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            autoFocus
            aria-label="Close credential"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink/65 transition-colors hover:border-brand hover:bg-brand hover:text-paper"
          >
            <Icon name="close" />
          </button>
        </div>

        <div className="flex flex-col gap-6 p-6 sm:p-8">
          {entry.asset ? (
            <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white p-2 sm:p-3">
              <img
                src={entry.asset}
                alt={`${entry.title} certificate issued by ${entry.issuer}`}
                loading="lazy"
                decoding="async"
                className="h-auto w-full rounded-xl object-contain"
              />
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-ink/20 bg-paper-raised p-6">
              <p className="text-sm leading-relaxed text-ink/65">
                {entry.status === 'completed'
                  ? 'The course is credited on my resume. The original certificate image is not available, so this entry links to the issuer\u2019s official course page rather than reproducing a document.'
                  : 'This is an open program I plan to complete next — shown as a preview, not a credential I hold.'}
              </p>
            </div>
          )}

          <p className="text-[15px] leading-relaxed text-ink/75 sm:text-base">{entry.description}</p>

          <div>
            <p className="label-xs">Topics covered</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {entry.topics.map((topic) => (
                <li
                  key={topic}
                  className="rounded-full border border-ink/10 bg-paper-raised px-3 py-1.5 text-[11px] text-ink/60"
                >
                  {topic}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-2.5 border-t border-ink/10 pt-6">
            {entry.asset ? (
              <a
                href={entry.asset}
                download
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-paper transition-colors hover:bg-brand-bright"
              >
                <Icon name="download" /> Download certificate
              </a>
            ) : null}
            {entry.verifyUrl ? (
              <a
                href={entry.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-ink/75 transition-colors hover:border-brand hover:bg-brand hover:text-paper"
              >
                Official page <Icon name="external" className="text-xs" />
              </a>
            ) : null}
            {entry.evidenceUrl ? (
              <a
                href={entry.evidenceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ink/[0.12] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-ink/55 transition-colors hover:border-brand hover:text-brand"
              >
                Evidence: resume <Icon name="external" className="text-xs" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default function Certifications() {
  const [filter, setFilter] = useState<Filter>('All');
  const [open, setOpen] = useState<Certification | null>(null);

  const results = useMemo(
    () => certifications.filter((entry) => isFilterMatch(entry, filter)),
    [filter],
  );

  const summary = [
    { value: credentialCounts.earned, label: 'Certificates in hand' },
    { value: credentialCounts.completed, label: 'Resume-verified courses' },
    { value: credentialCounts.open, label: 'Programs queued next' },
  ];

  return (
    <section id="certifications" className="relative bg-paper px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
          <SectionHeading
            eyebrow="07 / Credentials"
            title={
              <>
                Certifications<span className="text-brand">.</span>
              </>
            }
            subtitle="Five certificates held, resume-verified courses completed, and what I am working toward next — each entry labelled honestly."
          />

          <FadeIn className="grid grid-cols-3 divide-x divide-ink/10 border-t border-ink/10 pt-5 lg:min-w-[360px] lg:border-t-0 lg:pt-0">
            {summary.map((item) => (
              <div key={item.label} className="px-4 first:pl-0 last:pr-0">
                <p className="font-display text-3xl font-bold leading-none tracking-[-0.045em] text-ink sm:text-4xl">
                  {item.value}
                </p>
                <p className="mt-2 max-w-[9rem] text-[11px] leading-snug text-ink/50">{item.label}</p>
              </div>
            ))}
          </FadeIn>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter credentials">
            {credentialStatuses.map((status) => (
              <button
                key={status}
                type="button"
                role="tab"
                aria-selected={filter === status}
                onClick={() => setFilter(status)}
                className={cn(
                  'min-h-[40px] rounded-full border px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors duration-300',
                  filter === status
                    ? 'border-brand bg-brand text-paper'
                    : 'border-ink/15 bg-paper-raised text-ink/60 hover:border-brand/45 hover:text-brand',
                )}
              >
                {status}
              </button>
            ))}
          </div>

          <p
            aria-live="polite"
            className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/45"
          >
            Showing {results.length} of {certifications.length} credentials
          </p>
        </div>

        <div className="mt-2 grid gap-x-12 md:grid-cols-2">
          {results.map((entry, index) => (
            <FadeIn
              key={entry.id}
              delay={(index % 2) * 0.04}
              className="flex flex-col gap-4 border-t border-ink/10 py-7"
            >
              <div className="flex items-start gap-4">
                {entry.asset ? (
                  <img
                    src={entry.asset}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    className={cn(
                      'h-16 w-24 shrink-0 rounded-xl border border-ink/10 bg-white',
                      entry.assetKind === 'svg'
                        ? 'object-contain p-1'
                        : 'object-cover object-top',
                    )}
                  />
                ) : (
                  <span className="flex h-16 w-24 shrink-0 items-center justify-center rounded-xl border border-ink/10 bg-paper-raised font-display text-sm font-bold uppercase tracking-[0.08em] text-ink/45">
                    {entry.issuer.slice(0, 3)}
                  </span>
                )}

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                    <span
                      className={cn(
                        'inline-flex rounded-full border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em]',
                        statusStyles[entry.status],
                        entry.status === 'open' ? 'border-dashed' : undefined,
                      )}
                    >
                      {statusLabels[entry.status]}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink/35">
                      {entry.year}
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-display text-xl font-semibold leading-[1.1] tracking-[-0.03em] text-ink">
                    {entry.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink/50">
                    {entry.issuer} · {entry.level}
                  </p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-ink/60">{entry.description}</p>

              <ul className="flex flex-wrap gap-1.5">
                {entry.topics.map((topic) => (
                  <li
                    key={topic}
                    className="rounded-full border border-ink/10 bg-paper-raised px-2.5 py-1 text-[10px] uppercase tracking-[0.08em] text-ink/50"
                  >
                    {topic}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setOpen(entry)}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-ink/20 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.12em] text-ink/75 transition-colors hover:border-brand hover:bg-brand hover:text-paper"
                >
                  {entry.asset ? 'View certificate' : 'Details'}
                </button>
                {entry.verifyUrl ? (
                  <a
                    href={entry.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-2 py-2 text-[11px] font-medium uppercase tracking-[0.12em] text-ink/50 transition-colors hover:text-brand"
                  >
                    Official page <Icon name="external" className="text-[10px]" />
                  </a>
                ) : null}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      {open ? <CredentialModal entry={open} onClose={() => setOpen(null)} /> : null}
    </section>
  );
}
