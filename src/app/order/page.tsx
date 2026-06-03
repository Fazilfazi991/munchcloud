import Image from "next/image";
import type { Metadata } from "next";
import { AppWindow, Clock, MapPin, ShoppingBag, Store } from "lucide-react";
import { CtaButton } from "@/components/ui/CtaButton";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/data/assets";
import { brands } from "@/data/brands";
import { externalLinks } from "@/data/externalLinks";
import { lateNightFavourites, orderCategories, pickupStationInfo, trendingDishes } from "@/data/order";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Order Food",
  description: "Order Munch Cloud food brands through direct-order and delivery-platform placeholders.",
  path: "/order"
});

export default function OrderPage() {
  return (
    <main>
      <PageHero
        title="Your Favourite Food Brands. One Easy Place to Order."
        subtitle="Experience Munch Cloud concepts in Qatar through direct ordering placeholders or your preferred delivery platform."
        breadcrumb="Order Food"
      />
      <section className="py-16 md:py-24">
        <div className="section-shell grid gap-8 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-card bg-white p-8 shadow-soft">
            <p className="mb-5 inline-flex rounded-full bg-gold/45 px-4 py-2 text-xs font-extrabold uppercase text-[#785a00]">
              Best Value and Rewards
            </p>
            <h2 className="font-[var(--font-heading)] text-4xl font-extrabold">Munch Cloud Express</h2>
            <p className="mt-5 text-lg leading-8 text-muted">
              Placeholder direct ordering experience. Official links, app store URLs, and rewards details are pending confirmation.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {["Pickup placeholder", "Delivery placeholder", externalLinks.munchCloudExpress].map((item) => (
                <span key={item} className="rounded-full bg-cream px-4 py-2 text-sm font-bold text-muted">{item}</span>
              ))}
            </div>
            <div className="mt-8">
              <CtaButton href="/contact">
                <ShoppingBag className="h-4 w-4" aria-hidden />
                Order Online Now
              </CtaButton>
            </div>
            <div className="mt-5 flex flex-wrap gap-3 text-sm font-extrabold">
              <span className="rounded-full bg-near-black px-4 py-2 text-white">App Store placeholder</span>
              <span className="rounded-full bg-near-black px-4 py-2 text-white">Web-order placeholder</span>
            </div>
            <AppWindow className="absolute -bottom-7 right-8 h-40 w-40 rotate-[-8deg] text-line" aria-hidden />
          </div>
          <div className="rounded-card bg-[#e8e2d7] p-8 shadow-soft">
            <h2 className="font-[var(--font-heading)] text-4xl font-extrabold">Delivery Platforms</h2>
            <p className="mt-5 text-lg leading-8 text-muted">Delivery partner cards are placeholders until official platform URLs are supplied.</p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                ["Talabat", externalLinks.talabat],
                ["Snoonu", externalLinks.snoonu],
                ["Rafeeq", externalLinks.rafeeq],
                ["Deliveroo", externalLinks.deliveroo]
              ].map(([partner, link]) => (
                <div key={partner} className="rounded-[18px] bg-white p-7 text-center font-[var(--font-heading)] text-2xl font-extrabold text-muted">
                  {partner}
                  <p className="mt-2 font-[var(--font-body)] text-xs font-bold">{link}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="bg-white py-16 md:py-24">
        <div className="section-shell">
          <SectionHeading title="Browse by Category" description="Category shortcuts are ready for official menu connections." />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {orderCategories.map((category) => (
              <div key={category} className="rounded-card-sm bg-cream p-5 text-center font-extrabold">{category}</div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 md:py-24">
        <div className="section-shell">
          <SectionHeading title="Trending Dishes" description="Editable placeholders only. Add official dish names and values after menu approval." />
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {trendingDishes.map((dish) => (
              <article key={dish.name} className="overflow-hidden rounded-card bg-white shadow-soft">
                <div className="relative h-52"><Image src={dish.image} alt={dish.name} fill sizes="33vw" className="object-cover" /></div>
                <div className="p-6">
                  <h3 className="font-[var(--font-heading)] text-xl font-extrabold">{dish.name}</h3>
                  <p className="mt-2 text-sm font-bold text-muted">{dish.brand} · {dish.value}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-near-black py-16 text-white md:py-24">
        <div className="section-shell grid gap-8 md:grid-cols-2">
          <div>
            <SectionHeading title="Late-Night Favourites" description="Prepared for after-hours brand merchandising without unsupported 24-hour claims beyond configured operations copy." inverse />
            <div className="mt-8 grid gap-3">
              {lateNightFavourites.map((item) => <div key={item} className="rounded-card-sm bg-white/10 p-4 font-bold">{item}</div>)}
            </div>
          </div>
          <div className="rounded-card bg-white/10 p-8">
            <MapPin className="mb-5 h-8 w-8 text-primary" aria-hidden />
            <h2 className="font-[var(--font-heading)] text-3xl font-extrabold">Pickup Station Information</h2>
            <div className="mt-6 space-y-4">
              {pickupStationInfo.map((item) => <p key={item} className="text-white/72">{item}</p>)}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
