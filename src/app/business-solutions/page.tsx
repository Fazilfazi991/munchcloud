import { PartnershipCard } from "@/components/business/PartnershipCard";
import { CtaButton } from "@/components/ui/CtaButton";
import { PageHero } from "@/components/ui/PageHero";
import { images } from "@/data/assets";
import { businessSolutions } from "@/data/businessSolutions";

export default function BusinessSolutionsPage() {
  return (
    <main>
      <PageHero
        title="Build Your Food Business with Munch Cloud"
        subtitle="Scale your culinary vision with premium infrastructure, operational expertise, and market-ready solutions."
        image={images.kitchen}
        dark
        breadcrumb="Business Solutions"
      />
      <section className="py-16 md:py-24">
        <div className="section-shell">
          <div className="mb-10 text-center">
            <h2 className="font-[var(--font-heading)] text-4xl font-extrabold">Tailored Culinary Solutions</h2>
            <p className="mt-4 text-muted">From concept to delivery, we provide the platform for your food business to thrive.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {businessSolutions.map((solution, index) => (
              <PartnershipCard key={solution.slug} solution={solution} large={index === 0} />
            ))}
            <PartnershipCard
              solution={{
                slug: "franchise",
                title: "Franchise Opportunities",
                eyebrow: "Franchise",
                description: "Scale approved culinary formats through a structured franchise pathway. Placeholder details pending official terms.",
                image: images.launch,
                bestFor: "Franchise partners"
              }}
            />
          </div>
        </div>
      </section>
      <section className="bg-white py-16 md:py-24">
        <div className="section-shell">
          <h2 className="font-[var(--font-heading)] text-4xl font-extrabold">Business Benefits</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {["Kitchen infrastructure", "Brand and menu support", "Delivery onboarding", "Operational workflows", "Partnership flexibility", "Regional growth planning"].map((item) => (
              <div key={item} className="rounded-card bg-cream p-6 font-[var(--font-heading)] text-xl font-extrabold shadow-soft">{item}</div>
            ))}
          </div>
          <div className="mt-12 rounded-[32px] bg-near-black p-8 text-white md:p-12">
            <h2 className="font-[var(--font-heading)] text-4xl font-extrabold">Ready to discuss a model?</h2>
            <p className="mt-4 text-white/70">CTA placeholder for consultation routing. No guaranteed outcomes are implied.</p>
            <div className="mt-7"><CtaButton href="/contact">Book a Consultation</CtaButton></div>
          </div>
        </div>
      </section>
    </main>
  );
}
