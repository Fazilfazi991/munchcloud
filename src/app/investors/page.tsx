import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { CtaButton } from "@/components/ui/CtaButton";
import { PageHero } from "@/components/ui/PageHero";
import { images } from "@/data/assets";
import { brands } from "@/data/brands";
import { externalLinks } from "@/data/externalLinks";
import { compactContactFields } from "@/data/forms";

export default function InvestorsPage() {
  return (
    <main>
      <PageHero eyebrow="Investor Enquiries" title="Partner with a Qatar-Born Culinary Ecosystem" subtitle="Investor enquiry information is prepared without unverified statistics or return promises." image={images.heroCollage} breadcrumb="Investors" />
      <section className="py-16 md:py-24"><div className="section-shell grid gap-6 md:grid-cols-4">{["Multi-brand portfolio", "Cloud-kitchen infrastructure", "Partnership formats", "Regional direction"].map((item) => <div key={item} className="rounded-card bg-white p-6 font-extrabold shadow-soft">{item}</div>)}</div></section>
      <section className="bg-white py-16 md:py-24"><div className="section-shell grid gap-10 lg:grid-cols-2">
        <div><h2 className="font-[var(--font-heading)] text-4xl font-extrabold">Current Portfolio</h2><div className="mt-8 grid gap-3">{brands.map((brand) => <div key={brand.slug} className="rounded-card-sm bg-cream p-4 font-bold">{brand.name}</div>)}</div></div>
        <div className="rounded-card bg-cream p-8 shadow-soft"><h2 className="font-[var(--font-heading)] text-4xl font-extrabold">Qatar and UAE Map</h2><p className="mt-4 text-muted">Map and growth direction placeholder pending approved expansion details.</p><div className="mt-6"><CtaButton href="/contact" variant="outline">Company Profile Placeholder</CtaButton></div><p className="mt-4 text-xs font-bold text-muted">{externalLinks.companyProfile}</p></div>
      </div></section>
      <section className="py-16 md:py-24"><div className="section-shell"><EnquiryForm fields={compactContactFields} enquiryType="Investor Enquiry" sourcePage="investors" submitLabel="Send Investor Enquiry" /></div></section>
    </main>
  );
}
