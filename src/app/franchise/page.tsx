import { PartnershipCard } from "@/components/business/PartnershipCard";
import { CtaButton } from "@/components/ui/CtaButton";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { PageHero } from "@/components/ui/PageHero";
import { images } from "@/data/assets";
import { franchiseFormats } from "@/data/businessSolutions";
import { leadFormFields } from "@/data/forms";
import { faqs } from "@/data/pages";

export default function FranchisePage() {
  return (
    <main>
      <PageHero
        title="Scale with a Culinary Model Built for Modern Markets"
        subtitle="Join a proven ecosystem of high-performing brands with technology, operations playbooks, and supply-chain thinking."
        image={images.kitchen}
        breadcrumb="Franchise"
      />
      <section className="py-16 md:py-24">
        <div className="section-shell text-center">
          <CtaButton href="/contact">Apply to Franchise</CtaButton>
          <h2 className="mt-16 font-[var(--font-heading)] text-4xl font-extrabold">Flexible Franchise Formats</h2>
          <p className="mt-4 text-muted">Tailored models to fit market strategy and real estate capabilities.</p>
          <div className="mt-10 grid gap-6 text-left md:grid-cols-3">
            {franchiseFormats.map((format) => (
              <PartnershipCard
                key={format.title}
                solution={{
                  slug: "franchise",
                  title: format.title,
                  eyebrow: "Franchise",
                  description: format.description,
                  image: format.image,
                  bestFor: "Placeholder"
                }}
              />
            ))}
          </div>
        </div>
      </section>
      <section className="bg-white py-16 md:py-24"><div className="section-shell">
        <h2 className="font-[var(--font-heading)] text-4xl font-extrabold">Franchise Benefits</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">{["Multi-format brand portfolio", "Operational playbook placeholders", "Regional market support", "Delivery-first know-how", "Menu and brand systems", "Expansion planning"].map((item) => <div key={item} className="rounded-card bg-cream p-6 font-extrabold shadow-soft">{item}</div>)}</div>
      </div></section>
      <section className="py-16 md:py-24"><div className="section-shell grid gap-8 lg:grid-cols-2">
        <div><h2 className="font-[var(--font-heading)] text-4xl font-extrabold">Partner Journey</h2><div className="mt-8 space-y-4">{["Enquiry", "Market review", "Format selection", "Agreement and launch planning"].map((item, i) => <div key={item} className="rounded-card-sm bg-white p-5 shadow-soft"><strong className="text-primary">0{i + 1}</strong> {item}</div>)}</div></div>
        <div className="rounded-card bg-white p-8 shadow-soft"><h2 className="font-[var(--font-heading)] text-4xl font-extrabold">Expansion Map</h2><p className="mt-4 text-muted">Map placeholder for approved regional territories. No unsupported performance or ROI claims are included.</p></div>
      </div></section>
      <section className="bg-white py-16 md:py-24"><div className="section-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr]"><FaqAccordion items={faqs} /><EnquiryForm fields={leadFormFields} enquiryType="Franchise Enquiry" sourcePage="franchise" submitLabel="Apply to Franchise" /></div></section>
    </main>
  );
}
