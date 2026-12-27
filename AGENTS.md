# Varun B P — Portfolio · Agent Guide

Context for any future coding agent (or human) working on this portfolio.
Keep this file updated when architecture, data or conventions change.

## Project at a glance

- **Production URL:** <https://varunbp.vercel.app/> (Vercel project
  `varunbp-portfolio`, linked via `.vercel/project.json`). The URL must not
  change — deploys go through this same project.
- **Stack:** Vite 5 + React 18 + **TypeScript** + Tailwind CSS 3 +
  Framer Motion. No WebGL / Three.js: depth comes from editorial layout,
  sticky stacking, transforms and motion (deliberate, for performance).
- **Entry:** `index.html` → `src/main.tsx` → `src/App.tsx`.
- **One page, anchored sections, in this order:** `#home` (hero) → `#about` →
  `#experience` → `#capabilities` → `#projects` → `#skills` → `#education` →
  `#certifications` → `#achievements` → `#contact` → footer. (`Marquee` and
  `MarqueeTile` remain in `components/ui` but are not mounted in the current
  composition.)

## Source-of-truth rule (unchanged, and important)

All personal content — name, positioning, experience, projects, links, education,
certifications, achievements, contact — is real and traceable to one of:

1. `public/Varun_BP_Software_Engineer.pdf` (the fresher resume from Downloads, copied byte-for-byte),
2. `public/Varun BP Engg Resume.pdf` (the older engineering resume, kept as backup),
3. Varun's own repositories / live deployments (`github.com/Varunbp06`,
   `*.vercel.app` builds owned by him),
4. the previous portfolio source (`Varunbp06/varun-portfolio`,
   `src/data/portfolioData.js`) for the earlier full-stack projects,
   education detail, certifications and achievements,
5. current role details supplied by Varun: Software Engineer at CRE Spacez India,
   joining **14 December 2026**, working with ERPNext, Frappe, WordPress and web
   management; Agentic AI and Prompt Engineering are personal interests and
   project experience, not CRE Spacez job duties.

The hero portrait area is intentionally **empty** until Varun supplies a real
photograph. Do not use the old `public/varun-bp.jpg` or
`public/varun-bp-portrait.jpg`, stock photography, generated faces or an avatar
as a replacement. The placeholder is the 4:5 arch frame with crop marks and a
nameplate; the `Profile` data type no longer carries a `photo` field.
Metadata uses the original typographic `public/og-card.png` (1200×630) and
`public/apple-touch-icon.png`; no old portrait is referenced anywhere.
Verified education details: B.E. CGPA **7.8 / 10** (not 7.9).

**Never invent** a metric, client, employer, credential, project, screenshot,
repository or URL. Every external link in `src/data/` was HTTP-verified; if you
add one, verify it (`curl -sIL`) first. Projects without a public repo must keep
their `repoNote` instead of a link.

## Commands

```bash
npm run dev         # dev server (localhost:5173)
npm run typecheck   # tsc --noEmit (strict, noUnusedLocals/Parameters)
npm run build       # production build -> dist/
npm run preview     # serve dist (use --port 4175 for the QA script)
node qa-check.mjs   # headless-Chrome QA against http://127.0.0.1:4175/
                    # start preview as:
                    #   npm run preview -- --port 4175 --strictPort --host 127.0.0.1
                    # (without --host, Vite may bind IPv6-only and QA sees an empty page)
```

`qa-check.mjs` drives real Chrome over CDP and asserts: the ten sections
exist, no broken in-page anchors, one `<h1>` with the real name, safe external
links, the resume file resolves, the hero placeholder is empty and 4:5 and sits
left of the copy, no old-photo image is rendered, three sticky project cards
with the real GitHub repos, three live demo links, card content fits, all five
certificate assets resolve and thumbnails render, certificate verification links
are preserved, the fake preview reel is gone, ⌘K palette + Escape + Enter
navigation, nav scrolling, mobile menu open/Escape, no horizontal overflow or
clipped UI or sub-24px targets at
320/360/390/430/640/768/1024/1280/1440/1920, reduced-motion content parity,
and a clean console/request log. Run it before reporting any UI change done.

## Architecture

```
src/
  App.tsx                 section composition, ⌘K shortcut, MotionConfig
  main.tsx                React root
  styles/index.css        base tokens, focus styles, reduced-motion rules
  data/                   typed content (types.ts + one module per domain)
  lib/                    cn(), motion variants, hooks (active section, media query…)
  components/
    layout/               Navbar, Footer, ProgressBar, ScrollToTop, CommandPalette
    ui/                   FadeIn, Magnet, AnimatedText, Marquee, MarqueeTile,
                          ContactButton, ProjectButton, SectionHeading, SocialIcon
    sections/             Hero, About, Experience, Capabilities, Projects
                          (+ProjectVisual), Skills, Education, Certifications,
                          Achievements, Contact
```

Content is **never** hardcoded in a component — components render from
`src/data/*` typed by `src/data/types.ts`. If a data shape changes, update
`types.ts` and every consumer in the same change. Tailwind colour/type tokens
live in `tailwind.config.js`; global helpers/animations live in
`src/styles/index.css`.

## Design system

Warm editorial: paper stock, deep ink, emerald brand, marigold accent, with
dark night panels breaking up the long page.

- **Palette:** paper `#F4F1E8`, raised `#FBF9F3`, deep `#E9E4D7`; ink `#17211D`
  (soft `#3B4741`, muted `#6E766F`); brand `#0E5A4A`, brand-dark `#0A4035`,
  brand-bright `#16735F`; accent `#D98A2B`; night `#101A17`, night-soft `#15221E`.
  Use Tailwind tokens (`bg-paper`, `text-ink`, `bg-brand`, `bg-night`,
  `text-accent`, `border-ink/10`, `text-ink/60` …); update
  `tailwind.config.js` rather than hardcoding new hex values in components.
- **Typography:** Bricolage Grotesque for display/headings (`font-display`),
  IBM Plex Sans for body, IBM Plex Mono for labels/numbers. Loaded in
  `index.html` (keep the preconnect + one stylesheet request). Display type
  uses tight tracking and sub-1.1 leading. `.label-xs` is the uppercase mono
  micro-label helper (inherits colour, `opacity: 0.62`); `.display-title` is
  available for large custom display type.
- **Section rhythm:** standard sections use `px-4 sm:px-6 lg:px-10` and
  `py-24 lg:py-32` inside `max-w-[1400px]`; alternating `bg-paper` /
  `bg-paper-deep` bands. `#projects`, `#experience`'s feature panel and
  `#contact` + footer are dark (`bg-night` / `bg-brand`). Headings sit on paper
  by default — pass `theme="ink"` to `SectionHeading` for dark sections.
- **Cards/surfaces:** mostly open editorial rows separated by rules; cards use
  `rounded-[2rem]` + `border border-ink/10` / `border-paper/10` and generous
  padding. `.surface` / `.surface-hover` helpers still exist. Avoid stacking
  many small rounded boxes.
- **Controls:** `ContactButton` is a solid emerald pill (`min-h-[48px]`,
  uppercase tracked label, quiet lift). `ProjectButton` takes
  `tone="dark" | "paper"`. Buttons/links must stay ≥24px tall for QA (prefer
  ≥40–44px on primary controls).
- **Signature sections:** Hero = empty 4:5 portrait arch on the left with copy
  on the right on desktop, copy first on mobile, `h1` is `Varun B P.`;
  Capabilities = five arched doors driven by `capabilityDoors` in
  `src/data/capabilities.ts` (all eight capability IDs mapped); Projects = 3
  sticky stacked cards + technical modal + 7-item archive ledger; Skills =
  traceable skill chips highlighting matching groups; Certifications = status
  summary/filter + credential modal + 5 thumbnails; Achievements = two offset
  feature cards; Contact = dark section with paper form card and direct/social
  panels.
- **Hero portrait placeholder:** `[data-hero-portrait]` / `[data-portrait-frame]`
  is a deliberately empty 4:5 arch (`aspect-[4/5]`, `bg-paper-deep`, crop marks,
  nameplate) with no `<img>`. It must remain left of `[data-hero-copy]` at
  desktop. When Varun supplies the real photo, replace the placeholder contents
  (keep the 4:5 frame) and update QA accordingly.
- **Motion:** `FadeIn` is visible by default (transform/opacity only, no
  persistent opacity-0); `MotionConfig reducedMotion="user"` handles user
  preference. Hero has a role rotator and subtle ambient decoration; keep all
  text readable with motion disabled.

## Content contracts (verify before changing)

- 3 featured projects + 7 archive projects (details in modal preserve origin,
  changes, highlights, flow, stack, links, `repoNote`); never invent a repo.
- 18 credentials: 5 earned (assets under `public/certificates/`), 7 completed
  (resume-verified, official page links), 6 next-up previews. Counts drive the
  summary and stats; keep labels honest.
- 8 capability records; `capabilityDoors` maps every one to its door so the
  panel never has dead doors. Adding a capability requires mapping it.
- 3 education entries; CGPA 7.8/10; 4 languages; 2 achievements; 4 socials.
- Data shapes are strict TS — run `npm run typecheck` after data edits.

## Performance contracts (do not regress)

- **No scroll position or cursor position in React state.** Scroll-driven
  effects use `useScroll` motion values, refs, and one rAF-coalesced passive
  listener. `ProgressBar`, `Magnet`, `AnimatedText` and `Marquee` all follow
  this rule.
- **Marquee (not currently mounted):** `Marquee` / `MarqueeTile` and
  `src/data/marquee.ts` are kept but not rendered in `App.tsx`. If re-enabled,
  preserve the lazy media budget: mount an `<img>` only for tiles inside the
  viewport window while the section is near view, capped by
  `MARQUEE_MAX_MOUNTED` / `MARQUEE_LOAD_BUDGET`, with branded placeholders for
  the rest, no media on `saveData`/slow connections, and no motion under
  reduced motion. Do not "simplify" it to rendering every GIF.
- **Sticky project stack:** sticky positioning only from `lg` and only when the
  visitor has not requested reduced motion (`stackDesktop = isDesktop && !reduce`
  in `Projects.tsx`, using `useMediaQuery` + `useMounted`). Card wrappers are
  `lg:sticky lg:top-0 lg:h-[96vh]` only when `stackDesktop` is true; mobile and
  reduced-motion render normal flow with auto height. Keep all three featured
  cards in DOM order and preserve the technical-detail modal.
- Transform/opacity only; avoid animating `width`, `height`, `top`, `left`.
- One animation library (Framer Motion). Do not add GSAP/AOS/another scroll lib.

## Accessibility & overlays

- `MotionConfig reducedMotion="user"` in `App.tsx` neutralises transform
  animations for reduced-motion visitors; CSS additionally stops the marquee,
  float and orbit keyframes. Content is never hidden.
- Every overlay (mobile menu, command palette, project modal, credential modal)
  is portalled to `document.body`, closes on Escape, locks body scroll via
  `useBodyScrollLock`, autofocuses its close control, and returns focus to the
  previously focused element.
- Anchor targets rely on `scroll-margin-top` (see `index.css`) plus
  `scrollToSection()` — do not reintroduce brittle manual scroll offsets.
- Interactive targets must be ≥24px tall (QA flags smaller ones).

## Security

- No secrets in source. `VITE_WEB3FORMS_KEY` and `RESEND_API_KEY` come from the
  environment (see `.env.example`); `.env*` files are git-ignored.
- Contact form order (deliberate, see commit `a43862b`): `/api/contact`
  (Vercel function + Resend) first, because it is the only path the server can
  confirm → **Web3Forms** as the browser-side backstop whenever
  `VITE_WEB3FORMS_KEY` is set → an inline error that names the email address
  plus a manual `mailto:` fallback link. The form must never open the visitor's
  mail client automatically on submit, and must never silently drop a message.
  A 200 that is not a real `{ ok: true }` / `{ success: true }` JSON body must
  never count as delivered.
- Keep the `botcheck` honeypot field (Web3Forms' own field name), the
  email-format validation, and `rel="noopener noreferrer"` on every external
  `target="_blank"` link.

## Deployment

`main` on `github.com/Varunbp06/varun-bp-portfolio` auto-deploys to the existing
Vercel project — same URL, no new project. Build command `npm run build`, output
`dist`, and `api/contact.js` as a serverless function. Do not add a
`vercel.json` rewrite that breaks the SPA fallback or the API route.
