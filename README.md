# FinoVeda website

The public site at www.finoveda.com and its staff back office. Next.js 16 (App Router, server-rendered), hosted on Vercel with its server code in Mumbai (`bom1`, set in `vercel.json`), with forms, staff sign-in, blog and news, careers roles and site settings in Supabase (ap-south-1, Mumbai).

## Run it locally

```bash
npm ci
cp .env.example .env.local   # fill in the values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
```

Without the Supabase variables the public pages still render (the launch articles ship with the site); forms say they can't be sent and the back office says it isn't connected.

## Where things live

| Path | What it is |
|---|---|
| `src/app/page.tsx`, `src/app/_home/` | Home page and its 3D scroll story (three.js, GSAP, Lenis) |
| `src/app/(site)/` | Every other public page |
| `src/app/admin/` | Back office: inbox, blog and news, careers roles, team levels, site settings, activity log |
| `src/lib/forms.ts`, `forms-core.ts` | Form handling: validation, storage through `submit_form()` in Supabase, email through Resend |
| `src/lib/hc-engine.ts` | Business Health Check rule packs HC-2026.09 and IR-2026.09 |
| `content/*.json` | Services, law library, handbooks, formats, launch articles |
| `content/legal-src/*.md` | Masters of the public notices (W-01 to W-06, D-04) and the Corporate Charter (S-01) |
| `content/legal/*.json` | Generated from the masters: run `python3 scripts/legal/build_legal.py` after any change |
| `public/assets/cookie-consent.*` | The cookie banner from the Policy Library |

## Deploying on Vercel

Import this repository in Vercel (framework: Next.js, no build settings to change), add the environment variables below for Production and Preview, and deploy. Point www.finoveda.com at the project and set finoveda.com to redirect to it. A commercial site needs Vercel's Pro plan; the Hobby plan is for non-commercial use only.

## Environment variables

`SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SITE_URL`, `IP_HASH_SALT`, `FORM_GATE_KEY`, for email `RESEND_API_KEY`, `MAIL_FROM`, `MAIL_TO`, and for the optional bot check `NEXT_PUBLIC_TURNSTILE_SITE_KEY` (public by design) and `TURNSTILE_SECRET_KEY`. Only the Turnstile site key reaches the browser. No service-role key is used: row-level security decides what each staff level can read and change.

## Staff access

Staff create an account at /sign-in?as=staff. Every staff sign-in has two steps: the password, then a six-digit code from an authenticator app (set up at the first sign-in, at /mfa). The database grants staff rights only to sessions that passed both. A new account has no access until an IT admin sets its level in Team and levels. Levels: assistant, manager, partner, IT admin. If someone loses their authenticator, the project owner removes the factor in the Supabase dashboard (Authentication, Users).

## Security

- HTTPS only (HSTS), Content Security Policy, no framing by other sites, restrictive Permissions-Policy (all in `next.config.ts`).
- Row-level security on every table; staff rights require two-step sign-in (`has_right()` checks `aal2`). Staff can change a submission's status, not its content.
- Forms and consent records reach the database only through `submit_form_v2()` / `log_consent_v2()`, which need `FORM_GATE_KEY`; the original functions are not callable from outside. 12 submissions an hour per hashed IP, a hidden trap field, and optional Cloudflare Turnstile.
- The staff session cookie `fv_session` is HttpOnly, Secure, SameSite=Lax and lasts only for the browser session.
- Store prices are recalculated on the server; no card data is handled by the site.

## SEO

Server-rendered pages, one H1 each, unique titles and descriptions, canonical tags, Open Graph cards drawn per page, JSON-LD (Organization, WebSite, BreadcrumbList, Service, Article, Book, Product, FAQPage, JobPosting), `/sitemap.xml`, `/robots.txt`, 301s from the old site's addresses (`next.config.ts`), and a custom 404. Google Analytics 4 loads only after a visitor accepts analytics cookies; set the measurement ID and the Search Console code in Site settings.
