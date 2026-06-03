import Image from "next/image";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { PageHero } from "@/components/ui/PageHero";
import { getInsight, insights } from "@/data/insights";

export function generateStaticParams() {
  return insights.map((article) => ({ slug: article.slug }));
}

export default function InsightDetailPage({ params }: { params: { slug: string } }) {
  const article = getInsight(params.slug);

  if (!article) {
    notFound();
  }

  return (
    <main>
      <PageHero title={article.title} subtitle={article.excerpt} eyebrow={article.category} breadcrumb="Insights" />
      <article className="section-shell py-16">
        <div className="relative mb-10 h-[420px] overflow-hidden rounded-card shadow-soft">
          <Image src={article.image} alt={article.title} fill sizes="100vw" className="object-cover" />
        </div>
        <div className="mx-auto max-w-3xl text-lg leading-8 text-muted">
          <p>This article page is prepared for editable official content. Current text is a clearly labeled placeholder.</p>
        </div>
      </article>
      <section className="bg-white py-16 md:py-24"><div className="section-shell"><h2 className="mb-8 font-[var(--font-heading)] text-4xl font-extrabold">Related Articles</h2><div className="grid gap-6 md:grid-cols-3">{insights.filter((item) => item.slug !== article.slug).map((item) => <ArticleCard key={item.slug} article={item} />)}</div></div></section>
    </main>
  );
}
