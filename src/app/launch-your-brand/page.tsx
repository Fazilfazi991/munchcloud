import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/data/assets";
import { leadFormFields } from "@/data/forms";
import { faqs } from "@/data/pages";

export default function LaunchYourBrandPage() {
  return (
    <main>
      <PageHero
        eyebrow="Business Solutions"
        title="Launch Your Own Food Brand Without Building a Restaurant"
        subtitle="Munch Cloud provides kitchen, technology, and delivery-network support placeholders. You provide the vision."
        image={images.launch}
        breadcrumb="Launch Your Brand"
      />
      <section className="py-16 md:py-24"><div className="section-shell grid gap-6 md:grid-cols-3">
        {["Food entrepreneurs", "Existing restaurants", "Creators testing delivery-first concepts"].map((item) => <div key={item} className="rounded-card bg-white p-7 shadow-soft"><h2 className="font-[var(--font-heading)] text-2xl font-extrabold">{item}</h2><p className="mt-3 text-muted">Ideal partner profile placeholder for qualification and review.</p></div>)}
      </div></section>
      <section className="bg-white py-16 md:py-24"><div className="section-shell">
        <SectionHeading title="What Munch Cloud Supports" description="Support areas are described transparently and do not guarantee income, success, or zero-risk outcomes." />
        <div className="mt-8 grid gap-5 md:grid-cols-4">{["Kitchen access", "Brand direction", "Menu development", "Delivery onboarding"].map((item, index) => <div key={item} className="rounded-card bg-cream p-6 shadow-soft"><span className="text-primary font-extrabold">0{index + 1}</span><h3 className="mt-4 font-[var(--font-heading)] text-xl font-extrabold">{item}</h3></div>)}</div>
      </div></section>
      <section className="py-16 md:py-24"><div className="section-shell grid gap-8 lg:grid-cols-2">
        <div>
          <SectionHeading title="Four-Step Journey" />
          <div className="mt-8 space-y-4">{["Share your concept", "Shape cuisine and menu direction", "Prepare setup and onboarding", "Launch when approved and ready"].map((item, index) => <div key={item} className="rounded-card-sm bg-white p-5 shadow-soft"><strong className="text-primary">0{index + 1}</strong> {item}</div>)}</div>
        </div>
        <div>
          <SectionHeading title="Cuisine Direction Cards" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">{["Chicken", "Burgers", "Italian", "Asian", "Desserts", "Custom concept"].map((item) => <div key={item} className="rounded-card-sm bg-white p-5 font-extrabold shadow-soft">{item}</div>)}</div>
        </div>
      </div></section>
      <section className="bg-white py-16 md:py-24"><div className="section-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <FaqAccordion items={faqs} />
        <EnquiryForm fields={leadFormFields} enquiryType="Launch a Food Brand" sourcePage="launch-your-brand" submitLabel="Start Your Application" />
      </div></section>
    </main>
  );
}
