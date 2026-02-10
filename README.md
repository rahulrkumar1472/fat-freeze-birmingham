# Fat Freezing Birmingham (Next.js + Tailwind)

Consumer-facing website for **Fat Freezing Birmingham**:
- App Router + TypeScript + Tailwind
- Static-first marketing routes
- MDX blog in `content/blog`
- Booking + enquiry forms with validation
- Local JSON submission storage + optional SMTP email alerts
- Metadata, OpenGraph, JSON-LD, sitemap, and robots
- Static SEO files generated into `public/` at build time

## Stack

- Next.js 16 (App Router)
- React 19
- Tailwind CSS 4
- MDX via `next-mdx-remote`
- Validation via `zod`
- Email via `nodemailer`

## Routes

- `/`
- `/fat-freezing-birmingham/`
- `/fat-freezing-birmingham/abdomen/`
- `/fat-freezing-birmingham/love-handles/`
- `/fat-freezing-birmingham/inner-thighs/`
- `/fat-freezing-birmingham/outer-thighs/`
- `/fat-freezing-birmingham/upper-arms/`
- `/fat-freezing-birmingham/bra-back-fat/`
- `/pricing/`
- `/faqs/`
- `/blog/`
- `/blog/[slug]/`
- `/contact/`
- `/book/`

## Local Run

1. Install dependencies:

```bash
npm install
```

2. Create local env file:

```bash
cp .env.example .env.local
```

3. Start dev server:

```bash
npm run dev
```

4. Run checks:

```bash
npm run lint:ci
npm run typecheck
```

Open [http://localhost:3000](http://localhost:3000).

## Form Storage + Email

### Local storage
- Booking submissions: `data/submissions/bookings.json`
- Enquiry submissions: `data/submissions/enquiries.json`

### SMTP environment variables
Set these in `.env.local`:
- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_SECURE`
- `SMTP_USER`
- `SMTP_PASS`
- `SMTP_FROM`
- `SMTP_TO`

If SMTP is not configured, forms still save locally and skip email sending.

## Domain + SEO Config

- Set the production domain in one place via `NEXT_PUBLIC_SITE_URL` in `.env.local` (and Vercel env vars).
- If not set, the fallback domain is `https://fatfreezebirmingham.co.uk`.
- Build automatically generates:
  - `public/sitemap.xml`
  - `public/sitemap-pages.xml`
  - `public/robots.txt`

## Production Build

```bash
npm run build
npm run start
```

## Deploy (Vercel)

1. Push repo to GitHub.
2. Import into Vercel.
3. Set Vercel environment variables from `.env.example` (at minimum `NEXT_PUBLIC_SITE_URL`).
4. Deploy (Vercel runs `npm run build`, which regenerates SEO files).
5. In Vercel Domain settings, add your custom domain and configure DNS.
6. Verify:
   - `https://fatfreezebirmingham.co.uk/robots.txt`
   - `https://fatfreezebirmingham.co.uk/sitemap.xml`
   - `https://fatfreezebirmingham.co.uk/sitemap-pages.xml`

## Search Console Indexing

1. Open Google Search Console and add your domain property.
2. Submit `https://fatfreezebirmingham.co.uk/sitemap.xml`.
3. Use URL Inspection for key pages:
   - `/`
   - `/fat-freezing-birmingham/`
   - `/pricing/`
   - `/book/`
   - `/faqs/`
4. Click **Request Indexing** for each key page.

## Static Export Mode

The app supports static export rendering for pages, but **form API routes do not work in pure static hosting**.

To build static files:

```bash
NEXT_OUTPUT_MODE=export npm run build
```

Output folder: `out/`
