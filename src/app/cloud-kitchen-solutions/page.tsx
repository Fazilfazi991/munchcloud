import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/data/assets";
import { compactContactFields } from "@/data/forms";

export default function CloudKitchenSolutionsPage() {
  return (
    <main>
      <PageHero eyebrow="Kitchen Infrastructure" title="Cloud Kitchen Solutions for Delivery-First Growth" subtitle="Access operations-ready kitchen infrastructure designed for delivery-first workflows." image={images.kitchen} dark breadcrumb="Cloud Kitchen Solutions" />
      <section className="py-16 md:py-24"><div className="section-shell">
        <SectionHeading title="Infrastructure Benefits" />
        <div className="mt-8 grid gap-5 md:grid-cols-4">{["Shared prep workflows", "Delivery dispatch thinking", "Menu testing support", "Kitchen compliance placeholders"].map((item) => <div key={item} className="rounded-card bg-white p-6 font-extrabold shadow-soft">{item}</div>)}</div>
      </div></section>
      <section className="bg-white py-16 md:py-24"><div className="section-shell grid gap-8 lg:grid-cols-2">
        <div><SectionHeading title="Workflow Diagram" description="A placeholder flow for future operational documentation." /><div className="mt-8 space-y-4">{["Concept intake", "Kitchen setup", "Menu operations", "Delivery dispatch"].map((item, i) => <div key={item} className="rounded-card-sm bg-cream p-5 font-extrabold">0{i + 1} {item}</div>)}</div></div>
        <div><SectionHeading title="Ideal Partner Types" /><div className="mt-8 grid gap-4">{["Restaurants expanding delivery", "Food entrepreneurs", "Multi-brand operators"].map((item) => <div key={item} className="rounded-card-sm bg-cream p-5 font-bold">{item}</div>)}</div></div>
      </div></section>
      <section className="py-16 md:py-24"><div className="section-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]"><div className="rounded-card bg-near-black p-8 text-white"><h2 className="font-[var(--font-heading)] text-3xl font-extrabold">Explore kitchen availability</h2><p className="mt-4 text-white/70">CTA banner placeholder pending official operating model.</p></div><EnquiryForm fields={compactContactFields} enquiryType="Cloud Kitchen Solutions" sourcePage="cloud-kitchen-solutions" /></div></section>
    </main>
  );
}
