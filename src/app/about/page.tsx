import Image from "next/image";
import { ChefHat, Layers, Rocket, ShieldCheck } from "lucide-react";
import { CtaButton } from "@/components/ui/CtaButton";
import { InfoCard } from "@/components/ui/InfoCard";
import { PageHero } from "@/components/ui/PageHero";
import { images } from "@/data/assets";
import { milestones } from "@/data/pages";

export default function AboutPage() {
  return (
    <main>
      <PageHero
        title="Born in Qatar. Built for the World."
        subtitle="We are redefining the culinary landscape through technology, premium ingredients, and a passion for extraordinary delivery experiences."
        eyebrow="Our Origin"
        breadcrumb="About"
      />
      <section className="py-16 md:py-24">
        <div className="section-shell">
          <div className="mb-16 grid items-center gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-[var(--font-heading)] text-4xl font-extrabold">Our Story</h2>
              <p className="mt-5 text-lg leading-8 text-muted">Munch Cloud is presented as a Qatar-born culinary ecosystem. This story area is ready for approved founder, brand, and company background.</p>
            </div>
            <div className="relative h-80 overflow-hidden rounded-card shadow-soft"><Image src={images.heroCollage} alt="Munch Cloud food and technology visual placeholder" fill sizes="50vw" className="object-cover" /></div>
          </div>
          <div className="mb-10 text-center">
            <h2 className="font-[var(--font-heading)] text-4xl font-extrabold">The Munch Cloud Model</h2>
            <p className="mt-4 text-muted">An ecosystem designed for scale, quality, and speed without compromise.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <InfoCard icon={ShieldCheck} title="Optimized Shared Kitchens" description="Prepared infrastructure for multiple culinary concepts." />
            <InfoCard icon={Layers} title="Multi-Brand Synergy" description="Different brands managed under one efficient ecosystem." />
            <InfoCard icon={ChefHat} title="Culinary Core" description="Menu and brand support for delivery-first dining." />
            <InfoCard icon={Rocket} title="Rapid Expansion" description="Formats designed for future regional growth." />
          </div>
        </div>
      </section>
      <section className="bg-white py-16 md:py-24"><div className="section-shell grid items-center gap-10 lg:grid-cols-2">
        <div className="relative h-96 overflow-hidden rounded-card shadow-soft"><Image src={images.kitchen} alt="Kitchen and team placeholder visual" fill sizes="50vw" className="object-cover" /></div>
        <div><h2 className="font-[var(--font-heading)] text-4xl font-extrabold">Founder Story</h2><p className="mt-5 text-lg leading-8 text-muted">Founder biography placeholder. Add approved client copy and real portraits from `/public` when available.</p></div>
      </div></section>
      <section className="py-16 md:py-24"><div className="section-shell">
        <h2 className="font-[var(--font-heading)] text-4xl font-extrabold">Kitchen and Team Gallery</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">{[images.kitchen, images.launch, images.heroCollage].map((image, index) => <div key={image} className="relative h-64 overflow-hidden rounded-card shadow-soft"><Image src={image} alt={`Munch Cloud gallery placeholder ${index + 1}`} fill sizes="33vw" className="object-cover" /></div>)}</div>
      </div></section>
      <section className="bg-white py-16 md:py-24"><div className="section-shell">
        <h2 className="font-[var(--font-heading)] text-4xl font-extrabold">Milestones</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">{milestones.map((item) => <div key={item.year} className="rounded-card bg-cream p-6 shadow-soft"><span className="text-primary font-extrabold">{item.year}</span><h3 className="mt-3 font-[var(--font-heading)] text-xl font-extrabold">{item.title}</h3><p className="mt-2 text-sm text-muted">{item.text}</p></div>)}</div>
      </div></section>
      <section className="py-16 md:py-24"><div className="section-shell rounded-[32px] bg-near-black p-8 text-center text-white md:p-12"><Rocket className="mx-auto mb-5 h-9 w-9 text-primary" /><h2 className="font-[var(--font-heading)] text-4xl font-extrabold">Expansion Vision</h2><p className="mx-auto mt-4 max-w-2xl text-white/70">Prepared for approved Qatar-to-UAE expansion storytelling.</p><div className="mt-7"><CtaButton href="/uae">Explore UAE Expansion</CtaButton></div></div></section>
    </main>
  );
}
