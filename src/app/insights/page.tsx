import { InsightsExplorer } from "@/components/insights/InsightsExplorer";
import { CtaButton } from "@/components/ui/CtaButton";
import { PageHero } from "@/components/ui/PageHero";
import { insights } from "@/data/insights";

export default function InsightsPage() {
  return (
    <main>
      <PageHero title="Insights" subtitle="Editable articles on cloud kitchens, culinary concepts, and regional growth." breadcrumb="Insights" />
      <section className="py-16 md:py-24">
        <div className="section-shell">
          <InsightsExplorer articles={insights} />
          <div className="mt-16 rounded-[32px] bg-near-black p-8 text-center text-white md:p-12">
            <h2 className="font-[var(--font-heading)] text-4xl font-extrabold">Get Munch Cloud updates</h2>
            <p className="mt-3 text-white/70">Newsletter CTA placeholder for future email integration.</p>
            <div className="mt-7"><CtaButton href="/contact">Join the Newsletter</CtaButton></div>
          </div>
        </div>
      </section>
    </main>
  );
}
