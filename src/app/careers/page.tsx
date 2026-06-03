import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { PageHero } from "@/components/ui/PageHero";
import { compactContactFields } from "@/data/forms";

export default function CareersPage() {
  return (
    <main>
      <PageHero title="Careers" subtitle="Future openings and hiring information will be added after official confirmation." breadcrumb="Careers" />
      <section className="py-16 md:py-24"><div className="section-shell grid gap-6 md:grid-cols-3">{["Collaborative kitchens", "Delivery-first thinking", "Growth-minded teams"].map((item) => <div key={item} className="rounded-card bg-white p-7 shadow-soft"><h2 className="font-[var(--font-heading)] text-2xl font-extrabold">{item}</h2><p className="mt-3 text-muted">Culture placeholder pending approved HR copy.</p></div>)}</div></section>
      <section className="bg-white py-16 md:py-24"><div className="section-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]"><div><h2 className="font-[var(--font-heading)] text-4xl font-extrabold">Open Roles Placeholder</h2><p className="mt-4 text-muted">No open roles are published yet. Use the general application form for future routing.</p><div className="mt-6 rounded-card-sm bg-cream p-5 font-bold">Resume-upload UI placeholder</div></div><EnquiryForm fields={compactContactFields} enquiryType="Career Enquiry" sourcePage="careers" submitLabel="Send General Application" /></div></section>
      <section className="py-16"><div className="section-shell rounded-[32px] bg-near-black p-8 text-center text-white"><h2 className="font-[var(--font-heading)] text-3xl font-extrabold">Want to work with Munch Cloud?</h2><p className="mt-3 text-white/70">Career contact CTA placeholder.</p></div></section>
    </main>
  );
}
