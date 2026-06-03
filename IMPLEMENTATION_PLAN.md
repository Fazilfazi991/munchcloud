# Munch Cloud Website Implementation Plan

## Repository Findings

- The workspace did not contain an existing Next.js project.
- No `/reference-ui` folder or `/public` folder was present.
- The Stitch visual source files are in `stitch_munch_cloud_digital_ecosystem/`.
- Visual references reviewed include the homepage, mobile homepage, brands, brand detail, order food, business solutions, launch your brand, cloud kitchen solutions, managed partnership, investors, franchise, about, insights, contact, UAE expansion, and the design system.
- The visual language is warm cream/white, strong black Sora-style headings, red pill CTAs, rounded 18px-24px cards, dark business/footer sections, and premium food/kitchen photography.

## Implementation Approach

1. Scaffold a clean Next.js App Router project with TypeScript, Tailwind CSS, ESLint, and `next/font`.
2. Preserve the Stitch reference folder as source material.
3. Create reusable components for header, mobile navigation, footer, CTA buttons, section headings, cards, badges, breadcrumbs, and page shells.
4. Store editable site content in `src/data`.
5. Use remote food/kitchen images from the Stitch-generated HTML as placeholders because no local public assets were available.
6. Configure `next/image` remote patterns for the referenced Google-hosted images.
7. Build all requested routes so each returns a working page.
8. Recreate the homepage with all requested sections, extending the Stitch homepage while preserving its spacing, hierarchy, cream/red palette, rounded cards, and dark partnership treatment.
9. Run linting and production build, then fix blocking issues.
10. Verify the homepage at mobile, tablet, and desktop widths and check representative route rendering.

## Route Plan

- `/`: Full homepage.
- `/brands`: Brand listing with filters and brand cards.
- `/brands/[slug]`: Brand detail page generated from `brands.ts`.
- `/order`: Ordering options page.
- `/about`, `/contact`, `/insights`, `/insights/[slug]`: Content-driven pages.
- `/business-solutions`, `/launch-your-brand`, `/cloud-kitchen-solutions`, `/franchise`, `/managed-partnership`, `/investors`, `/uae`: Business page shells using shared solution data.
- `/careers`, `/faq`, `/privacy-policy`, `/terms`, `/refund-policy`, `/delivery-policy`: Prepared informational routes with placeholder-safe copy.

## Quality Checklist

- No invented official external ordering URLs, contacts, statistics, ratings, or unsupported claims.
- Placeholder values are clearly labeled.
- All CTAs link to prepared internal routes or placeholder buttons where real URLs are unavailable.
- Responsive layouts avoid horizontal overflow.
- Mobile sticky bottom CTA bar is included.
- README and BUILD_STATUS will document setup and completion.
