# Keystone Builders — Claude Code Project Memory

## Business Context
Keystone Builders is a premium residential and commercial contractor 
serving [Metro Area]. Demo site built by Alectronic Solutions to showcase 
what a $5K-$8K contractor web presence looks like.

## Design System
- Primary: #1C2B3A (slate charcoal)
- Accent: #C9A96E (warm stone gold)
- Background: #F5F1EB (off-white linen)
- Danger/highlight: #8B3A2A (deep rust, sparingly)
- Text: #1A1A1A primary, #5A5A5A secondary

## Typography
- Display: Playfair Display (600, 700) — headings only
- Body: Inter (400, 500, 600) — all UI text
- Load via next/font/google

## Tech Stack
- Next.js 14, TypeScript, App Router
- Tailwind CSS with custom tokens in tailwind.config.ts
- Framer Motion for animations
- Static export (output: 'export') — Cloudflare Pages
- Forms end in the thank-you window, no backend
- next/image for ALL images

## Animation Rules
- Page entry: stagger fade-up (y: 30 → 0, opacity 0 → 1, 0.6s)
- Scroll reveals: whileInView, once: true, threshold 0.15
- Hover: scale(1.02), 250ms ease
- NO infinite loops, NO auto-playing carousels

## Quality Gates (check before every section)
- [ ] Mobile-first (375px base, then md/lg breakpoints)
- [ ] No placeholder divs — use real next/image
- [ ] No lorem ipsum
- [ ] Tailwind tokens only (no hardcoded hex in JSX)
- [ ] Each section has ONE job, stated in a comment at top of file

## Strict Rules
- No em dashes anywhere in copy or code comments
- No overline pill labels above section headings (AI tell)
- No stock-photo hero — use a construction site image or video
- License number displayed in trust bar and footer

## The opening video

`src/components/home/OpeningVideo.tsx` plays `public/video/opening.mp4` (and `opening-p.mp4`, an upright cut for phones) behind the home page heading. The first frame is a plain picture (`opening.avif`), so the page is complete without the video. It loads after the page, pauses off screen, has a pause button, and never loads with reduced motion or data saver. Layout is in `opening.css` beside it. The scroll scene sits right below in a `.follow` wrapper that fades it in.

## Forms, chat and security

Asked for by Alec on January 1, 2027. These replace anything older in this file about FormSubmit or other form services.

- Every form ends in `sayThanks()` (`src/components/ThankYou.tsx`): a window that says "Thank you" and how to reach Alec. Nothing is sent or saved, and no form has an `action`.
- The chat opens from a plain text link on a tab at the bottom right, and from "Ask a question" in the footer (`data-ask`). `useAskTab.ts` keeps the tab on top of the phone bar (`data-action-bar`) and hides it while the footer link is on screen.
- `scripts/secure.mjs` runs after every build. It gives each page its own Content-Security-Policy and writes `out/_headers`. Inline event handlers and scripts from other sites will not run. Keep `npm audit` at 0.
- Accessibility target: WCAG 2.2 AA. Windows over the page use a native `<dialog>` or `useModal`.
