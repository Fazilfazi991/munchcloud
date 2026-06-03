import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { PageHero } from "@/components/ui/PageHero";
import { images } from "@/data/assets";
import { compactContactFields } from "@/data/forms";
import { faqs } from "@/data/pages";

export default function ManagedPartnershipPage() {
  return (
    <main>
      <PageHero eyebrow="Managed Partnership" title="Invest in a Food Concept. Let the System Do the Heavy Lifting." subtitle="A transparent managed partnership overview. This page does not promise investment returns." image={images.kitchen} dark breadcrumb="Managed Partnership" />
      <section className="py-16 md:py-24"><div className="section-shell grid gap-8 md:grid-cols-3">{["Strategic investors", "Passive operating partners", "Brand growth collaborators"].map((item) => <div key={item} className="rounded-card bg-white p-7 shadow-soft"><h2 className="font-[var(--font-heading)] text-2xl font-extrabold">{item}</h2><p className="mt-3 text-muted">Ideal partner profile placeholder for review conversations.</p></div>)}</div></section>
      <section className="bg-white py-16 md:py-24"><div className="section-shell">
        <h2 className="font-[var(--font-heading)] text-4xl font-extrabold">Managed Services</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-4">{["Brand setup", "Kitchen operations", "Delivery onboarding", "Reporting placeholders"].map((item) => <div key={item} className="rounded-card bg-cream p-6 font-extrabold shadow-soft">{item}</div>)}</div>
      </div></section>
      <section className="py-16 md:py-24"><div className="section-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr]"><div><h2 className="font-[var(--font-heading)] text-4xl font-extrabold">Process Timeline</h2><div className="mt-8 space-y-4">{["Initial enquiry", "Concept and partner review", "Commercial discussion", "Launch planning"].map((item, i) => <div key={item} className="rounded-card-sm bg-white p-5 shadow-soft"><strong className="text-primary">0{i + 1}</strong> {item}</div>)}</div><div className="mt-8"><FaqAccordion items={faqs} /></div></div><EnquiryForm fields={compactContactFields} enquiryType="Managed Partnership" sourcePage="managed-partnership" /></div></section>
    </main>
  );
}
