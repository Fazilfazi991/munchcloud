import Image from "next/image";
import { CtaButton } from "@/components/ui/CtaButton";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/data/assets";

type BusinessRoutePageProps = {
  title: string;
  subtitle: string;
  eyebrow: string;
  primaryCta: string;
  secondaryCta?: string;
};

export function BusinessRoutePage({ title, subtitle, eyebrow, primaryCta, secondaryCta }: BusinessRoutePageProps) {
  return (
    <main>
      <PageHero title={title} subtitle={subtitle} eyebrow={eyebrow} image={images.kitchen} dark breadcrumb={title} />
      <section className="py-16 md:py-24">
        <div className="section-shell grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading title={title} description={subtitle} />
            <div className="mt-8 flex flex-wrap gap-4">
              <CtaButton href="/contact">{primaryCta}</CtaButton>
              {secondaryCta ? (
                <CtaButton href="/business-solutions" variant="outline">
                  {secondaryCta}
                </CtaButton>
              ) : null}
            </div>
          </div>
          <div className="relative h-[420px] overflow-hidden rounded-card shadow-soft">
            <Image src={images.launch} alt={title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
      </section>
      <section className="bg-white py-16 md:py-24">
        <div className="section-shell grid gap-5 md:grid-cols-3">
          {["Concept Review", "Operational Setup", "Launch Support"].map((item, index) => (
            <div key={item} className="rounded-card bg-cream p-7 shadow-soft">
              <span className="font-[var(--font-heading)] text-4xl font-extrabold text-primary">0{index + 1}</span>
              <h2 className="mt-5 font-[var(--font-heading)] text-2xl font-extrabold">{item}</h2>
              <p className="mt-3 text-sm leading-6 text-muted">Placeholder workflow detail pending official operational content.</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
