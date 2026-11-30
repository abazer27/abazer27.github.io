# Akbar Hazura Neldi — Portfolio

Bilingual (EN / ID) developer portfolio built with Next.js 16 (App Router, Cache Components), Tailwind CSS 4 and `motion`.

## Features

- Interactive terminal in the hero (`help`, `about`, `skills`, `projects`, `experience`, `contact`, `resume`, `lang`, `theme`, `open <slug>`, `clear`) with Tab-completion
- Native `app/[lang]` routing, `proxy.ts` redirects `/` by `Accept-Language`, dictionaries in `dictionaries/`
- Project detail pages at `/[lang]/projects/[slug]`
- Dark (default) / light theme via `next-themes`, animations respect reduced motion
- Contact form: server action posting to [Resend](https://resend.com), honeypot, validation, per-IP rate limit
- Sitemap, robots, Open Graph images, JSON-LD

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public URL, used for canonical links, sitemap and OG |
| `RESEND_API_KEY` | Resend API key. Without it the form shows "not set up" |
| `CONTACT_TO_EMAIL` | Where contact messages are delivered |

Without a verified domain, Resend only delivers to the email of the account that owns the API key. To send elsewhere, verify a domain and change `from` in `app/actions.ts`.

## Scripts

- `npm run dev` / `npm run build` / `npm start`
- `npm run lint`
- `npm test` — Node's built-in test runner (`lib/lib.test.mts`)

## Content

All content lives in `data/` (facts, stack, dates) and `dictionaries/` (translated text). Add a project by adding its slug to `ProjectSlug` in `lib/i18n.ts`, an entry in `data/projects.ts`, and `projectItems` text in both dictionaries.

## Deploying

This app needs a Node host (the contact form is a server action and `proxy.ts` runs on the server), so it cannot be served by GitHub Pages. Vercel works out of the box; set the three variables above.
