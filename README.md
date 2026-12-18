# SEO & GEO Freelancing Website

Personal SEO and GEO (AI search) consultancy website with monthly subscription plans, built with
**Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Lucide icons · Framer Motion**.

## Features

- Sections: sticky nav, hero, services, monthly pricing (3 plans + custom quote + comparison table),
  5-step process timeline, why choose / about, industries, FAQ accordion, enquiry form, footer.
- Every pricing / audit CTA scrolls to the form with the plan pre-selected (also works as `/?plan=growth#contact`).
- Real enquiry delivery, validated on both client and server (zod):
  - **Server mode** (Vercel / Node): `/api/enquiry` sends email via **Resend** or **SMTP**, with honeypot,
    time-trap, same-origin check, rate limiting, payload size limit and optional **Cloudflare Turnstile**.
  - **Static mode** (GitHub Pages): form posts to **Web3Forms** if `NEXT_PUBLIC_WEB3FORMS_KEY` is set, otherwise to
    **FormSubmit** using `NEXT_PUBLIC_CONTACT_EMAIL` (no key needed; confirm FormSubmit's one-time activation email).
  - If delivery is not configured, the form says so honestly and offers WhatsApp/email instead. No fake success.
- WhatsApp: floating button, contact links and "Enquire on WhatsApp" with the form details prefilled.
- Technical SEO: unique titles/descriptions, canonical URLs, Open Graph/Twitter cards, generated OG image,
  `sitemap.xml`, `robots.txt`, web manifest, ProfessionalService + OfferCatalog + WebSite JSON-LD built only
  from configured details, semantic headings (single H1), accessible nav, custom 404, privacy and terms pages.
- No fake stats, testimonials or guarantees. Empty contact details are hidden, never invented.

## Configure your details

All contact details live in environment variables (see `.env.example`). Anything left empty is hidden.
The live public values are committed in `.env.production`; never put secrets there.

| Variable | Example |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://www.yourdomain.com` |
| `NEXT_PUBLIC_BRAND_NAME` / `NEXT_PUBLIC_OWNER_NAME` | `Harish SEO` / `Harish` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | `hello@yourdomain.com` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` / `NEXT_PUBLIC_PHONE` | `919876543210` (country code, digits only) |
| `NEXT_PUBLIC_LINKEDIN_URL` etc. | full profile URLs |

Plans, services, FAQs and industries are edited in `src/data/content.ts`. Site-wide text and SEO title
are in `src/config/site.ts`. `NEXT_PUBLIC_*` values are baked in at build time, so redeploy after changing them.

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in your values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production server
```

## Deploy option A: GitHub Pages (static)

1. Push this project to the `main` branch of a GitHub repository.
   Name it `<username>.github.io` to serve at `https://<username>.github.io`, or any name to serve at
   `https://<username>.github.io/<repo>` (the base path is handled automatically).
2. Repository **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Repository **Settings → Secrets and variables → Actions → Variables** and add (all optional except the form key):
   `WEB3FORMS_KEY`, `BRAND_NAME`, `OWNER_NAME`, `LOCATION`, `CONTACT_EMAIL`, `WHATSAPP_NUMBER`, `PHONE`,
   `LINKEDIN_URL`, `INSTAGRAM_URL`, `FACEBOOK_URL`, `X_URL`, and `SITE_URL` only if you use a custom domain.
   Get `WEB3FORMS_KEY` free at https://web3forms.com using the email where enquiries should arrive.
4. Run **Actions → Deploy to GitHub Pages → Run workflow** (it also runs on every push to `main`).

Notes: GitHub Pages can't set custom security headers or run server code, and `robots.txt`/`sitemap.xml`
are only honoured by search engines at the domain root, so for best SEO use a `<username>.github.io`
repository or a custom domain.

## Deploy option B: Vercel (recommended for the secure server form)

1. Import the GitHub repository at https://vercel.com/new (framework is auto-detected).
2. Add the environment variables from `.env.example`, including `ENQUIRY_TO_EMAIL` and either
   `RESEND_API_KEY` + `RESEND_FROM` or the `SMTP_*` values (Gmail needs an App Password).
   Optional: `NEXT_PUBLIC_TURNSTILE_SITE_KEY` + `TURNSTILE_SECRET_KEY` for Cloudflare Turnstile.
3. Deploy, add your domain, then set `NEXT_PUBLIC_SITE_URL` to it and redeploy.

## After going live

- Add the site to Google Search Console and submit `/sitemap.xml`.
- Test the enquiry form once and confirm the email arrives.
- Review the Privacy Policy and Terms (`src/app/privacy-policy`, `src/app/terms-and-conditions`) with your own legal advisor.
- If you add analytics (e.g. GA4), turn the privacy notice in `src/components/CookieNotice.tsx` into a consent banner.
