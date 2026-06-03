# Munch Cloud Culinary Concepts Website

Official website build for Munch Cloud Culinary Concepts, a Qatar-born multi-brand cloud-kitchen and culinary ecosystem.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Reusable React components
- Lucide icons
- Next.js Image optimization
- Local editable content files in `src/data`

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Quality Commands

```bash
npm run lint
npm run build
```

## Content Editing

Editable content lives in:

- `src/data/brands.ts`
- `src/data/navigation.ts`
- `src/data/homepage.ts`
- `src/data/insights.ts`
- `src/data/businessSolutions.ts`
- `src/data/contact.ts`
- `src/data/externalLinks.ts`
- `src/data/forms.ts`
- `src/data/order.ts`
- `src/data/pages.ts`

No official external ordering URLs, contact details, ratings, or statistics were invented. Missing official values are labeled as placeholders.

## Forms and Integrations

Reusable forms submit to `POST /api/enquiries`.

Without an email, CRM, or database provider configured, submissions run in safe development mode and return a confirmation response. Configure the placeholders in `.env.example` for production integrations:

- Email provider
- CRM webhook
- Google Sheets webhook
- WhatsApp number
- Analytics IDs
- External order links

## SEO

The app includes:

- Page metadata helpers and brand-specific dynamic metadata
- Open Graph metadata support
- Canonical URL support through `NEXT_PUBLIC_SITE_URL`
- `sitemap.xml`
- `robots.txt`
- Future landing-page route placeholders for approved SEO content briefs

## Visual References

The Stitch-generated references are preserved in:

```text
stitch_munch_cloud_digital_ecosystem/
```

No `/reference-ui` or pre-existing `/public` assets were present in the repository when implementation began.
