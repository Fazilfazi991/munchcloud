import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, BadgeCheck, Bike, Gift, Sparkles } from "lucide-react";
import { CtaButton } from "@/components/ui/CtaButton";
import { PageHero } from "@/components/ui/PageHero";
import { brands, getBrand } from "@/data/brands";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return brands.map((brand) => ({ slug: brand.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const brand = getBrand(params.slug);
  if (!brand) return {};
  return pageMetadata({
    title: brand.name,
    description: brand.shortDescription,
    path: `/brands/${brand.slug}`
  });
}

export default function BrandDetailPage({ params }: { params: { slug: string } }) {
  const brand = getBrand(params.slug);

  if (!brand) {
    notFound();
  }

  return (
    <main>
      <PageHero title={brand.name} subtitle={brand.description} eyebrow={brand.category} image={brand.heroImage} breadcrumb={brand.name} />
      <section className="py-16 md:py-24">
        <div className="section-shell grid items-center gap-10 lg:grid-cols-2">
          <div className="relative h-[420px] overflow-hidden rounded-card shadow-soft">
            <Image src={brand.heroImage} alt={brand.name} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            {brand.comingSoon ? (
              <span className="absolute left-6 top-6 rounded-full bg-white px-5 py-2 text-sm font-extrabold uppercase text-primary">Coming Soon</span>
            ) : null}
          </div>
          <div>
            {brand.logoImage ? (
              <div className="relative h-28 w-full max-w-sm">
                <Image src={brand.logoImage} alt={`${brand.name} logo`} fill sizes="(max-width: 768px) 320px, 384px" className="object-contain object-left" />
              </div>
            ) : (
              <p className="text-sm font-extrabold uppercase tracking-[0.14em]" style={{ color: brand.accentColor }}>{brand.logo}</p>
            )}
            <h2 className="mt-4 font-[var(--font-heading)] text-4xl font-extrabold">Delivery-first flavour, built for Doha.</h2>
            <p className="mt-5 text-lg leading-8 text-muted">{brand.description}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="rounded-full px-4 py-2 text-sm font-extrabold text-white" style={{ backgroundColor: brand.accentColor }}>
                {brand.category}
              </span>
              <span className="rounded-full bg-gold/50 px-4 py-2 text-sm font-extrabold text-[#785a00]">
                {brand.comingSoon ? "Coming Soon" : "Available placeholders"}
              </span>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <CtaButton href="/order">Order Now</CtaButton>
              <CtaButton href="/brands" variant="outline">
                View All Brands
              </CtaButton>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-white py-16 md:py-24">
        <div className="section-shell">
          <h2 className="font-[var(--font-heading)] text-4xl font-extrabold">Signature Menu Grid</h2>
          <p className="mt-3 text-muted">Editable placeholder values only. No prices are invented.</p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {brand.signatureItems?.map((item) => (
              <article key={item.name} className="rounded-card bg-cream p-6 shadow-soft">
                <Sparkles className="mb-5 h-7 w-7" style={{ color: brand.accentColor }} aria-hidden />
                <h3 className="font-[var(--font-heading)] text-xl font-extrabold">{item.name}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{item.description}</p>
                <p className="mt-4 rounded-full bg-white px-4 py-2 text-sm font-bold text-muted">{item.placeholderValue}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 md:py-24">
        <div className="section-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-card bg-near-black p-8 text-white shadow-soft">
            <Gift className="mb-5 h-8 w-8 text-primary" aria-hidden />
            <h2 className="font-[var(--font-heading)] text-3xl font-extrabold">Featured Offers</h2>
            <div className="mt-6 space-y-4">
              {brand.offers?.map((offer) => (
                <div key={offer.title} className="rounded-card-sm bg-white/10 p-5">
                  <h3 className="font-extrabold">{offer.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/70">{offer.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {brand.benefits?.map((benefit) => (
              <div key={benefit} className="rounded-card bg-white p-6 shadow-soft">
                <BadgeCheck className="mb-5 h-7 w-7 text-primary" aria-hidden />
                <h3 className="font-[var(--font-heading)] text-lg font-extrabold">{benefit}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-white py-16 md:py-24">
        <div className="section-shell">
          <h2 className="font-[var(--font-heading)] text-4xl font-extrabold">Delivery Platform Availability</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {Object.entries(brand.orderLinks || {}).map(([platform, value]) => (
              <div key={platform} className="rounded-card-sm bg-cream p-5">
                <Bike className="mb-4 h-6 w-6 text-primary" aria-hidden />
                <h3 className="font-extrabold capitalize">{platform.replace(/([A-Z])/g, " $1")}</h3>
                <p className="mt-2 text-sm text-muted">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 md:py-24">
        <div className="section-shell">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="font-[var(--font-heading)] text-4xl font-extrabold">Related Brands</h2>
            <CtaButton href="/brands" variant="outline">All Brands</CtaButton>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {brands.filter((item) => item.slug !== brand.slug).slice(0, 3).map((item) => (
              <a key={item.slug} href={`/brands/${item.slug}`} className="group rounded-card bg-white p-5 shadow-soft">
                <h3 className="font-[var(--font-heading)] text-xl font-extrabold">{item.name}</h3>
                <p className="mt-2 text-sm text-muted">{item.category}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-primary">
                  View Brand <ArrowRight className="h-4 w-4" aria-hidden />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <div className="fixed bottom-[72px] left-3 right-3 z-30 md:hidden">
        <a href="/order" className="block rounded-full bg-primary px-5 py-4 text-center text-sm font-extrabold text-white shadow-soft">
          Order {brand.name}
        </a>
      </div>
    </main>
  );
}
