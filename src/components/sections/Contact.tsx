import { useState, type FormEvent } from 'react';
import { profile, socials } from '../../data/profile';
import { cn } from '../../lib/utils';
import ContactButton from '../ui/ContactButton';
import FadeIn from '../ui/FadeIn';
import Icon from '../ui/SocialIcon';
import SectionHeading from '../ui/SectionHeading';

type Status = { type: 'success' | 'error'; text: string } | null;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Web3Forms access key — the same delivery method the earlier portfolio used.
 * It comes from the environment (`VITE_WEB3FORMS_KEY`, set in the Vercel
 * project) and is never hardcoded. A Web3Forms access key is a form key, not a
 * secret, so it is safe for the browser to hold.
 */
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;

interface FormState {
  name: string;
  email: string;
  message: string;
  /** Honeypot — Web3Forms' own field name. Bots fill it, people never see it. */
  botcheck: string;
}

const emptyForm: FormState = { name: '', email: '', message: '', botcheck: '' };

export default function Contact() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [status, setStatus] = useState<Status>(null);
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});

  /**
   * Direct email fallback. Carries whatever the visitor already typed so a
   * failed send never costs them their message. Always targets the same inbox
   * the server route uses.
   */
  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    `Portfolio Contact — ${form.name.trim() || 'Website visitor'}`,
  )}&body=${encodeURIComponent(
    `${form.message.trim()}\n\n— ${form.name.trim()}${form.email.trim() ? ` (${form.email.trim()})` : ''}`,
  )}`;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setStatus({ type: 'error', text: `Copy failed — my email is ${profile.email}` });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (form.botcheck) return; // honeypot: silently drop bots

    // PRT-12: mark each invalid field and move focus to the first error.
    const nextErrors: { name?: string; email?: string; message?: string } = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim()) nextErrors.email = 'Please enter your email address.';
    else if (!EMAIL_RE.test(form.email)) nextErrors.email = 'That email address does not look valid.';
    if (!form.message.trim()) nextErrors.message = 'Please enter a message.';
    setErrors(nextErrors);
    const firstInvalid = (['name', 'email', 'message'] as const).find((key) => nextErrors[key]);
    if (firstInvalid) {
      setStatus({ type: 'error', text: 'Please fix the highlighted fields.' });
      window.requestAnimationFrame(() => {
        document.getElementById(`contact-${firstInvalid}`)?.focus();
      });
      return;
    }
    setErrors({});

    setSending(true);
    setStatus(null);

    try {
      // Primary delivery: the same-origin server route, which sends through the
      // transactional provider with the visitor as Reply-To. It is the only path
      // the server can actually confirm, so it is tried first. A static host can
      // answer 200 with the SPA fallback page, so only a real JSON { ok: true }
      // counts — anything else is treated as a failure.
      const primary = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          company: form.botcheck,
        }),
      }).catch(() => null);
      const data = (await primary?.json().catch(() => null)) as { ok?: boolean } | null;

      if (primary?.ok && data?.ok === true) {
        setStatus({ type: 'success', text: 'Message sent — it lands straight in my inbox.' });
        setForm(emptyForm);
        return;
      }

      // Secondary delivery: Web3Forms, kept only as a backstop for the case
      // where the server route is not configured on a given deployment. It is
      // a third-party browser call, so it cannot be verified from the server.
      if (WEB3FORMS_KEY) {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            name: form.name,
            email: form.email,
            message: form.message,
            subject: `Portfolio Contact — ${form.name}`,
            from_name: form.name,
            botcheck: form.botcheck,
          }),
        });
        const result = (await response.json().catch(() => null)) as { success?: boolean } | null;

        if (response.ok && result?.success) {
          setStatus({ type: 'success', text: 'Message sent — it lands straight in my inbox.' });
          setForm(emptyForm);
          return;
        }
      }

      // Never silently drop a message: hand the visitor a working address.
      setStatus({
        type: 'error',
        text: `Could not send just now — email me at ${profile.email} and I'll reply.`,
      });
    } catch {
      setStatus({
        type: 'error',
        text: `Could not send just now — email me at ${profile.email} and I'll reply.`,
      });
    } finally {
      setSending(false);
    }
  };

  const fieldClass =
    'w-full rounded-2xl border border-ink/[0.12] bg-paper-raised px-4 py-3.5 text-sm text-ink placeholder:text-ink/35 transition-colors duration-300 focus:border-brand focus:bg-white focus:outline-none';

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-paper/10 bg-night px-4 py-24 text-paper sm:px-6 lg:px-10 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_8%,rgba(22,115,95,0.34),transparent_42%),radial-gradient(circle_at_92%_88%,rgba(217,138,43,0.12),transparent_36%)]"
      />

      <div className="relative mx-auto max-w-[1400px]">
        <SectionHeading
          theme="ink"
          eyebrow="09 / Contact"
          title={
            <>
              Let&apos;s build something<span className="text-accent">.</span>
            </>
          }
          subtitle="Let's connect about software engineering, ERPNext, Frappe, WordPress, web management, AI projects or collaboration."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-7">
          {/* ---------------- Form ---------------- */}
          <FadeIn className="rounded-[2rem] border border-paper/10 bg-paper p-6 text-ink shadow-[0_30px_80px_-40px_rgba(0,0,0,0.8)] sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="label-xs">Start a conversation</p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl">
                  Send a message
                </h3>
              </div>
              <span className="hidden items-center gap-2 pb-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/40 sm:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
                Straight to inbox
              </span>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5" noValidate>
              {/* Honeypot — invisible to people, irresistible to bots */}
              <input
                type="text"
                name="botcheck"
                value={form.botcheck}
                onChange={(event) => setForm({ ...form, botcheck: event.target.value })}
                className="hidden"
                style={{ display: 'none' }}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-name" className="label-xs">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    value={form.name}
                    onChange={(event) => {
                      setForm({ ...form, name: event.target.value });
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Your name"
                    autoComplete="name"
                    required
                    aria-invalid={errors.name ? true : undefined}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={cn(fieldClass, errors.name && 'border-[#A63D27] bg-[#A63D27]/[0.03]')}
                  />
                  {errors.name ? (
                    <p id="contact-name-error" role="alert" className="text-xs text-[#963520]">
                      {errors.name}
                    </p>
                  ) : null}
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-email" className="label-xs">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(event) => {
                      setForm({ ...form, email: event.target.value });
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@company.com"
                    autoComplete="email"
                    required
                    aria-invalid={errors.email ? true : undefined}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={cn(fieldClass, errors.email && 'border-[#A63D27] bg-[#A63D27]/[0.03]')}
                  />
                  {errors.email ? (
                    <p id="contact-email-error" role="alert" className="text-xs text-[#963520]">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="contact-message" className="label-xs">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  value={form.message}
                  onChange={(event) => {
                    setForm({ ...form, message: event.target.value });
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="What are you building, and how can I help?"
                  required
                  aria-invalid={errors.message ? true : undefined}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={cn(
                    fieldClass,
                    'resize-y',
                    errors.message && 'border-[#A63D27] bg-[#A63D27]/[0.03]',
                  )}
                />
                {errors.message ? (
                  <p id="contact-message-error" role="alert" className="text-xs text-[#963520]">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              {status ? (
                <div
                  role="status"
                  aria-live="polite"
                  className={cn(
                    'rounded-2xl border px-4 py-3 text-sm',
                    status.type === 'success'
                      ? 'border-brand/25 bg-brand/[0.06] text-brand'
                      : 'border-[#A63D27]/25 bg-[#A63D27]/[0.05] text-[#8E3220]',
                  )}
                >
                  <p>{status.text}</p>
                  {status.type === 'error' ? (
                    <a
                      href={mailtoHref}
                      className="mt-1 inline-flex min-h-[32px] items-center gap-2 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-ink/70 underline underline-offset-4 transition-colors hover:text-brand"
                    >
                      <Icon name="mail" /> Email me directly
                    </a>
                  ) : null}
                </div>
              ) : null}

              <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
                <ContactButton type="submit" disabled={sending}>
                  {sending ? 'Sending…' : 'Send message'}
                </ContactButton>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex min-h-[44px] items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-ink/50 transition-colors hover:text-brand"
                >
                  <Icon name={copied ? 'check' : 'mail'} />
                  {copied ? 'Email copied' : 'Copy email instead'}
                </button>
              </div>
            </form>
          </FadeIn>

          {/* ---------------- Details ---------------- */}
          <FadeIn delay={0.08} className="flex flex-col gap-5">
            <div className="rounded-[2rem] border border-paper/10 bg-paper/[0.035] p-6 sm:p-8">
              <p className="label-xs">Direct</p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.03em] text-paper sm:text-3xl">
                Reach me directly
              </h3>
              <ul className="mt-6 flex flex-col">
                <li className="flex items-start gap-4 border-t border-paper/10 py-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-paper/10 bg-paper/[0.04] text-accent">
                    <Icon name="mail" />
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper/40">
                      Email
                    </span>
                    <a
                      href={`mailto:${profile.email}`}
                      className="mt-0.5 inline-block py-1 text-sm text-paper/80 transition-colors hover:text-accent"
                    >
                      {profile.email}
                    </a>
                  </span>
                </li>
                <li className="flex items-start gap-4 border-t border-paper/10 py-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-paper/10 bg-paper/[0.04] text-accent">
                    <Icon name="phone" />
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper/40">
                      Phone
                    </span>
                    <a
                      href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}
                      className="mt-0.5 inline-block py-1 text-sm text-paper/80 transition-colors hover:text-accent"
                    >
                      {profile.phone}
                    </a>
                  </span>
                </li>
                <li className="flex items-start gap-4 border-y border-paper/10 py-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-paper/10 bg-paper/[0.04] text-accent">
                    <Icon name="pin" />
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper/40">
                      Location
                    </span>
                    <span className="mt-0.5 py-1 text-sm text-paper/80">{profile.location}</span>
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-[2rem] border border-paper/10 bg-paper/[0.035] p-6 sm:p-8">
              <p className="label-xs">Elsewhere</p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.03em] text-paper sm:text-3xl">
                Find me online
              </h3>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target={social.href.startsWith('mailto') ? undefined : '_blank'}
                      rel={social.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                      className="flex min-h-[62px] items-center gap-3 rounded-2xl border border-paper/10 bg-paper/[0.03] px-4 py-3 transition-colors duration-300 hover:border-accent/60 hover:bg-paper/[0.07]"
                    >
                      <Icon name={social.icon} className="text-lg text-accent" />
                      <span className="flex min-w-0 flex-col">
                        <span className="text-sm font-medium text-paper/90">{social.label}</span>
                        <span className="truncate text-[11px] text-paper/45">{social.handle}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href={profile.resume}
                download={profile.resumeFileName}
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-accent transition-colors hover:text-paper"
              >
                <Icon name="download" /> Download resume (PDF)
              </a>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
