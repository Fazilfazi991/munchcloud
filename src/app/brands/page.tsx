import type { Metadata } from "next";
import { BrandExplorer } from "@/components/brands/BrandExplorer";
import { CtaButton } from "@/components/ui/CtaButton";
import { PageHero } from "@/components/ui/PageHero";
import { brands } from "@/data/brands";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Our Brands",
  description: "Explore Munch Cloud's growing family of chef-crafted culinary concepts.",
  path: "/brands"
});

export default function BrandsPage() {
  return (
    <main>
      <PageHero
        title="A World of Flavour Under One Roof"
        subtitle="Explore Munch Cloud's growing family of chef-crafted culinary concepts."
        breadcrumb="Our Brands"
      />
      <section className="py-12 md:py-20">
        <div className="section-shell">
          <BrandExplorer brands={brands} />
          <div className="mx-auto mt-16 max-w-3xl rounded-[32px] border border-line bg-white p-8 text-center shadow-soft">
            <h2 className="font-[var(--font-heading)] text-3xl font-extrabold">Not sure what to order?</h2>
            <p className="mt-3 text-muted">Craving-quiz placeholder. Connect this to menu logic once official menus are confirmed.</p>
            <div className="mt-6">
              <CtaButton href="/order">Find Your Craving</CtaButton>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
