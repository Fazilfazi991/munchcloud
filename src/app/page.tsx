import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bike,
  Building2,
  ChefHat,
  CircleCheck,
  Clock3,
  Globe2,
  Rocket,
  Smartphone,
  Store
} from "lucide-react";
import { FoodBrandCard } from "@/components/brands/FoodBrandCard";
import { PartnershipCard } from "@/components/business/PartnershipCard";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { CtaButton } from "@/components/ui/CtaButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/data/assets";
import { brands } from "@/data/brands";
import { franchiseFormats } from "@/data/businessSolutions";
import { ecosystemSteps, partnershipSteps, whyMunchCloud } from "@/data/homepage";
import { insights } from "@/data/insights";

const heroBadges = [
  { label: "Qatar Homegrown", icon: ChefHat },
  { label: "24/7 Operations", icon: Clock3 },
  { label: "Multiple Food Brands", icon: Store },
  { label: "Delivery Across Doha", icon: Bike }
];

const trustStripCards = [
  { label: "Qatar-Born Culinary Ecosystem", icon: ChefHat },
  { label: "24/7 Food Operations", icon: Clock3 },
  { label: "Multiple Virtual Restaurant Brands", icon: Store },
  { label: "Delivery Across Doha", icon: Bike }
];

export default function HomePage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-cream py-14 md:py-24">
        <div className="absolute right-0 top-0 hidden h-full w-[64%] rounded-bl-[120px] bg-white/45 md:block" />
        <div className="section-shell relative grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="mb-5 inline-flex rounded-full bg-gold/30 px-4 py-2 text-xs font-extrabold text-[#785a00]">
              Qatar Homegrown. Built for the World.
            </p>
            <h1 className="font-[var(--font-heading)] text-5xl font-extrabold leading-[1.05] text-near-black md:text-7xl">
              One Kitchen. <span className="text-primary">Many Flavours.</span>
              <span className="block">Built in Qatar. Ready for the World.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
              Explore chef-crafted food brands available 24/7 across Doha, or partner with Munch Cloud to launch and scale your own culinary concept.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <CtaButton href="/brands">Explore Our Brands</CtaButton>
              <CtaButton href="/launch-your-brand" variant="outline">
                Start a Food Brand
              </CtaButton>
            </div>
            <div className="mt-8 grid max-w-xl grid-cols-2 gap-3 sm:gap-4">
              {heroBadges.map(({ label, icon: Icon }) => (
                <div key={label} className="flex min-h-28 flex-col items-center justify-center gap-3 rounded-[18px] border border-red-100 bg-white/92 p-4 text-center shadow-[0_12px_30px_rgba(245,27,23,0.08)] sm:min-h-24 sm:flex-row sm:justify-start sm:gap-4 sm:p-5 sm:text-left">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary sm:h-12 sm:w-12">
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden />
                  </span>
                  <span className="max-w-32 font-[var(--font-heading)] text-sm font-extrabold leading-snug text-near-black sm:text-base">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="relative h-[360px] overflow-hidden rounded-card bg-white shadow-soft md:h-[570px]">
              <video
                aria-label="Munch Cloud culinary preparation hero video"
                className="h-full w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                poster={images.heroCollage}
              >
                <source src="/8477331-hd_1920_1080_24fps.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-near-black/20 via-transparent to-white/10" />
            </div>
            <div className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-[18px] bg-white/88 p-4 shadow-soft backdrop-blur">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white">
                <Bike className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <p className="font-extrabold">Delivery Across Doha</p>
                <p className="text-xs font-bold text-muted">Placeholder platform integrations</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-8">
        <div className="section-shell grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {trustStripCards.map(({ label, icon: Icon }) => (
            <div
              key={label}
              className="flex min-h-[185px] flex-col items-center justify-center rounded-card bg-cream/80 px-4 py-6 text-center shadow-[0_14px_38px_rgba(21,21,21,0.04)] sm:min-h-[210px] sm:px-7 sm:py-8"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-primary shadow-[0_14px_30px_rgba(21,21,21,0.06)] sm:h-20 sm:w-20">
                <Icon className="h-8 w-8 sm:h-10 sm:w-10" aria-hidden />
              </span>
              <h2 className="mt-5 max-w-[240px] font-[var(--font-heading)] text-base font-extrabold leading-snug text-near-black sm:mt-6 sm:text-xl">
                {label}
              </h2>
              <span className="mt-5 h-1 w-7 rounded-full bg-primary sm:mt-6" aria-hidden />
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="section-shell">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading title="Flavours for Every Craving" description="Discover original culinary concepts crafted for modern delivery." />
            <Link href="/brands" className="inline-flex items-center gap-2 text-sm font-extrabold text-primary">
              View All Brands
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <div className="hide-scrollbar flex snap-x gap-6 overflow-x-auto pb-4 lg:grid lg:grid-cols-3 lg:overflow-visible">
            {brands.slice(0, 6).map((brand) => (
              <FoodBrandCard key={brand.slug} brand={brand} compact />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="section-shell">
          <SectionHeading
            align="center"
            title="One Smart Kitchen. Many Culinary Experiences."
            description="Munch Cloud connects infrastructure, culinary brands, platform workflows, and delivery operations in one ecosystem."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-4">
            {ecosystemSteps.map((step, index) => (
              <div key={step} className="rounded-card bg-cream p-6 shadow-soft">
                <span className="text-sm font-extrabold text-primary">0{index + 1}</span>
                <h3 className="mt-4 font-[var(--font-heading)] text-xl font-extrabold">{step}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="section-shell grid gap-8 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-card bg-white p-8 shadow-soft">
            <p className="mb-5 inline-flex rounded-full bg-gold/40 px-4 py-2 text-xs font-extrabold uppercase text-[#785a00]">
              Munch Cloud Express
            </p>
            <h2 className="font-[var(--font-heading)] text-3xl font-extrabold md:text-5xl">
              Your Favourite Brands. One Easy Ordering Experience.
            </h2>
            <p className="mt-5 text-lg leading-8 text-muted">
              Order directly through the Munch Cloud Express placeholder experience, mix brands in one cart, and prepare for app-based convenience.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <CtaButton href="/order">Order Online</CtaButton>
              <CtaButton href="/order" variant="dark">
                Download App
              </CtaButton>
            </div>
            <Smartphone className="absolute -bottom-8 right-8 h-44 w-44 rotate-[-10deg] text-line" aria-hidden />
          </div>
          <div className="rounded-card bg-[#e8e2d7] p-8 shadow-soft">
            <h3 className="font-[var(--font-heading)] text-3xl font-extrabold">Delivery partner placeholders</h3>
            <p className="mt-4 text-muted">Official links are not provided yet, so these are labeled placeholders.</p>
            <div className="mt-7 grid grid-cols-2 gap-4">
              {["Talabat", "Snoonu", "Deliveroo", "Rafeeq"].map((partner) => (
                <div key={partner} className="rounded-[18px] bg-white px-5 py-7 text-center font-[var(--font-heading)] text-2xl font-extrabold text-muted shadow-soft">
                  {partner}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-near-black py-16 text-white md:py-24">
        <div className="section-shell grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="mb-5 inline-flex rounded-full bg-primary/20 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.12em] text-[#ffb4a9]">
              Business Solutions
            </p>
            <h2 className="font-[var(--font-heading)] text-4xl font-extrabold leading-tight md:text-6xl">
              Your Food Brand. <span className="text-[#ffb4a9]">Our Kitchen Infrastructure.</span>
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/72">
              Launch a delivery-first culinary concept with kitchen access, branding support, licensing guidance and delivery onboarding.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <CtaButton href="/launch-your-brand">Launch Your Brand</CtaButton>
              <CtaButton href="/business-solutions" variant="gold">
                Explore Partnership Models
              </CtaButton>
            </div>
          </div>
          <div className="relative h-[420px] overflow-hidden rounded-card shadow-soft">
            <Image src={images.kitchen} alt="Munch Cloud kitchen infrastructure" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-t from-near-black via-transparent to-transparent" />
          </div>
        </div>
      </section>

      <section className="bg-near-black pb-16 text-white md:pb-24">
        <div className="section-shell">
          <SectionHeading title="From Idea to Launch" inverse />
          <div className="mt-10 grid gap-5 md:grid-cols-4">
            {partnershipSteps.map((step, index) => (
              <div key={step} className="rounded-card border border-white/12 bg-white/8 p-6">
                <span className="font-[var(--font-heading)] text-4xl font-extrabold text-primary">0{index + 1}</span>
                <h3 className="mt-5 font-[var(--font-heading)] text-xl font-extrabold">{step}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="section-shell">
          <SectionHeading align="center" title="Built to Scale Beyond One Kitchen" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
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

      <section className="bg-white py-16 md:py-24">
        <div className="section-shell">
          <SectionHeading title="Why Munch Cloud" description="Built for culinary creators, operators, and partners who need an agile route to market." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyMunchCloud.map((item) => (
              <div key={item} className="flex items-center gap-4 rounded-card bg-cream p-6 shadow-soft">
                <CircleCheck className="h-6 w-6 text-primary" aria-hidden />
                <span className="font-[var(--font-heading)] text-lg font-extrabold">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="section-shell grid items-center gap-8 rounded-[36px] bg-white p-8 shadow-soft md:grid-cols-[1fr_0.8fr] md:p-12">
          <div>
            <p className="mb-4 inline-flex rounded-full bg-gold/35 px-4 py-2 text-xs font-extrabold uppercase text-[#785a00]">
              Expansion
            </p>
            <h2 className="font-[var(--font-heading)] text-4xl font-extrabold md:text-5xl">From Qatar to the UAE</h2>
            <p className="mt-5 text-lg leading-8 text-muted">Munch Cloud is preparing the next stage of its culinary expansion.</p>
            <div className="mt-7">
              <CtaButton href="/uae">Register Your Interest</CtaButton>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[Globe2, Store, Building2, Rocket].map((Icon, index) => (
              <div key={index} className="rounded-card bg-cream p-7 text-primary">
                <Icon className="h-10 w-10" aria-hidden />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="section-shell">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading title="Insights" description="Editable articles for operations, brand growth, and regional expansion." />
            <Link href="/insights" className="inline-flex items-center gap-2 text-sm font-extrabold text-primary">
              View Insights
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {insights.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="section-shell text-center">
          <div className="mx-auto max-w-3xl rounded-[36px] bg-near-black p-8 text-white shadow-soft md:p-12">
            <ChefHat className="mx-auto mb-5 h-10 w-10 text-primary" aria-hidden />
            <h2 className="font-[var(--font-heading)] text-4xl font-extrabold">Join the Munch Cloud Club</h2>
            <p className="mx-auto mt-4 max-w-xl text-white/68">Newsletter signup is prepared as a placeholder until official mailing tools are provided.</p>
            <form className="mx-auto mt-7 flex max-w-xl flex-col gap-3 sm:flex-row">
              <input className="min-h-12 flex-1 rounded-full border border-white/12 bg-white px-5 text-near-black outline-none" placeholder="Your email address" type="email" />
              <button type="button" className="rounded-full bg-primary px-7 py-3 font-extrabold text-white">
                Join
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
