# Ideasphere Website

Website for Ideasphere Knowledge Partner Pvt Ltd, an AI-powered business transformation and growth studio (AI. Build. Automate. Grow.).

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI**: React 19

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
├── app/
│   ├── page.tsx                 # Home
│   ├── solutions/               # Solutions overview + /solutions/[slug] pillar pages
│   ├── industries/ work/ about/ how-we-work/ insights/ contact/ careers/
│   ├── api/                     # contacts, newsletter, applications (Postgres via DATABASE_URL)
│   └── sitemap.ts robots.ts opengraph-image.tsx icon.svg
├── components/
│   ├── layout/                  # Navbar, Footer, NewsletterForm
│   ├── sections/                # PageHero, CTASection, ProcessSteps, WorkCard
│   ├── ui/                      # Button, Icon, Reveal, SectionHeading, FAQ, Breadcrumbs, JsonLd, Logo
│   └── visuals/                 # Code-drawn hero and pillar visuals (no image assets)
├── data/site.ts                 # All site copy: pillars, industries, work, FAQs, form options
└── lib/seo.ts                   # Page metadata + schema.org JSON-LD helpers
```

Content lives in `data/site.ts`. Items that need business input are marked
`TODO(content)` or `placeholder: true`. Do not add unverified clients, metrics or testimonials.

Old URLs `/services`, `/products` and `/impact` permanently redirect to `/solutions` and `/work` (see `next.config.ts`).
Set `NEXT_PUBLIC_SITE_URL` to override the canonical site URL (defaults to https://www.ideasphere.co.in).

## Development

The project uses:
- Mobile-first responsive design
- Clean, minimal, futuristic aesthetic
- SEO-friendly structure
- Reusable component architecture

## Build

```bash
npm run build
npm start
```

## License

Copyright © 2026 Ideasphere Knowledge Partner Pvt Ltd
