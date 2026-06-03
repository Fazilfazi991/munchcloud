import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { PageHero } from "@/components/ui/PageHero";
import { images } from "@/data/assets";
import { brands } from "@/data/brands";
import { compactContactFields } from "@/data/forms";
import { insights } from "@/data/insights";

export default function UaePage() {
  return (
    <main>
      <PageHero eyebrow="UAE Expansion" title="From Qatar to the UAE" subtitle="Munch Cloud is preparing the next stage of its culinary expansion." image={images.heroCollage} breadcrumb="UAE" />
      <section className="py-16 md:py-24"><div className="section-shell"><h2 className="font-[var(--font-heading)] text-4xl font-extrabold">Expansion Introduction</h2><p className="mt-4 max-w-3xl text-muted">This page is prepared for approved UAE expansion content, partner interest, and brand portfolio positioning.</p></div></section>
      <section className="bg-white py-16 md:py-24"><div className="section-shell"><h2 className="font-[var(--font-heading)] text-4xl font-extrabold">Brand Portfolio</h2><div className="mt-8 grid gap-4 md:grid-cols-3">{brands.map((brand) => <div key={brand.slug} className="rounded-card bg-cream p-5 font-extrabold shadow-soft">{brand.name}</div>)}</div></div></section>
      <section className="py-16 md:py-24"><div className="section-shell grid gap-8 lg:grid-cols-2"><div className="rounded-card bg-white p-8 shadow-soft"><h2 className="font-[var(--font-heading)] text-4xl font-extrabold">Partnership Options</h2><div className="mt-6 space-y-3">{["Brand launch partner", "Franchise partner", "Regional market collaborator"].map((item) => <p key={item} className="rounded-card-sm bg-cream p-4 font-bold">{item}</p>)}</div></div><div className="rounded-card bg-near-black p-8 text-white"><h2 className="font-[var(--font-heading)] text-4xl font-extrabold">Expansion Map</h2><p className="mt-4 text-white/70">Map placeholder pending approved UAE market details.</p></div></div></section>
      <section className="bg-white py-16 md:py-24"><div className="section-shell grid gap-10 lg:grid-cols-[1.1fr_0.9fr]"><EnquiryForm fields={compactContactFields} enquiryType="UAE Register Interest" sourcePage="uae" submitLabel="Register Interest" /><div><h2 className="font-[var(--font-heading)] text-3xl font-extrabold">Newsletter</h2><p className="mt-3 text-muted">Use the footer newsletter placeholder or register interest here for UAE-specific updates.</p><div className="mt-6"><ArticleCard article={insights[2]} /></div></div></div></section>
    </main>
  );
}
