import { CtaButton } from "./CtaButton";
import { PageHero } from "./PageHero";
import { futureLandingPages } from "@/data/pages";

export function FutureLandingPage({ slug }: { slug: string }) {
  const page = futureLandingPages.find((item) => item.slug === slug);

  if (!page) {
    return null;
  }

  return (
    <main>
      <PageHero title={page.title} subtitle={page.subtitle} breadcrumb={page.title} />
      <section className="py-16 md:py-24">
        <div className="section-shell">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="rounded-card bg-white p-8 shadow-soft">
              <h2 className="font-[var(--font-heading)] text-3xl font-extrabold">Prepared Content Brief</h2>
              <p className="mt-4 text-muted">
                This future landing page is intentionally not expanded into duplicated SEO copy. Add researched, approved, page-specific content before publishing as a primary campaign page.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {["Audience intent", "Approved claims", "Local proof points", "Conversion path"].map((item) => (
                <div key={item} className="rounded-card bg-white p-6 font-extrabold shadow-soft">{item} placeholder</div>
              ))}
            </div>
          </div>
          <div className="mt-10 rounded-[32px] bg-near-black p-8 text-white">
            <h2 className="font-[var(--font-heading)] text-3xl font-extrabold">Next step</h2>
            <p className="mt-3 text-white/70">Route is ready for future content strategy and client-approved landing-page copy.</p>
            <div className="mt-6"><CtaButton href="/contact">Discuss This Page</CtaButton></div>
          </div>
        </div>
      </section>
    </main>
  );
}
