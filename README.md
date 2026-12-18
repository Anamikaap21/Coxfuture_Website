# Coxfuture Technology — Marketing Website

Production-ready marketing website for **Coxfuture Technology** built with Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS 4, GSAP + ScrollTrigger, Lenis, Motion, React Three Fiber, React Hook Form + Zod, Web3Forms, and WhatsApp Business Cloud API.

## 1. Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 2. Environment Variables

Configure these keys in `.env.local` (and in Vercel Project Settings for production):

| Variable | Description |
| --- | --- |
| `WEB3FORMS_ACCESS_KEY` | Access key from [web3forms.com](https://web3forms.com) for email delivery & auto-reply |
| `WHATSAPP_API_URL` | Meta Graph API endpoint (`https://graph.facebook.com/v21.0/<PHONE_NUMBER_ID>/messages`) |
| `WHATSAPP_TOKEN` | Permanent access token for WhatsApp Business Cloud API |
| `OWNER_WHATSAPP_NUMBER` | Owner WhatsApp number with country code (e.g. `919876543210`) |
| `NEXT_PUBLIC_SITE_URL` | Production URL used for metadata, `sitemap.xml`, and `robots.txt` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Public WhatsApp number used by floating chat & contact links |

> Note: When `WEB3FORMS_ACCESS_KEY` or WhatsApp keys are omitted locally, `/api/contact` and `/api/whatsapp` gracefully simulate delivery so you can test the full UI flow without errors.

## 3. Replacing Placeholder Content & Images

- **All copy, services, pricing, projects, case studies, testimonials, team members, FAQs, blogs, and navigation links** live in `lib/constants.ts`.
- **Calendly URL** is configured at `SITE_CONFIG.calendlyUrl` in `lib/constants.ts`.
- **Placeholder images** are stored in `public/images/` with descriptive filenames (`portfolio-*.svg`, `case-study-*.svg`, `before-website.svg`, `after-website.svg`, `blog-*.svg`, `team-*.svg`). Swap them with your real `.png` / `.webp` / `.jpg` assets and update paths in `lib/constants.ts`.

## 4. Deployment (Vercel)

1. Push the repository to GitHub / GitLab / Bitbucket.
2. Import into [Vercel](https://vercel.com).
3. Add the environment variables from `.env.example`.
4. Deploy.
