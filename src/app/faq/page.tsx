import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { PageHero } from "@/components/ui/PageHero";
import { faqs } from "@/data/pages";

export default function FaqPage() {
  return (
    <main>
      <PageHero title="FAQ" subtitle="Frequently asked questions are prepared as placeholders pending official content." breadcrumb="FAQ" />
      <section className="py-16 md:py-24"><div className="section-shell max-w-4xl"><FaqAccordion items={faqs} /></div></section>
    </main>
  );
}
