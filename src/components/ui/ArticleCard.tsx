import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Article } from "@/types";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="overflow-hidden rounded-card bg-white shadow-soft">
      <div className="relative h-52">
        <Image src={article.image} alt={article.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
        <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-xs font-extrabold text-near-black">
          {article.category}
        </span>
      </div>
      <div className="p-6">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">{article.dateLabel}</p>
        <h3 className="mt-3 font-[var(--font-heading)] text-xl font-extrabold">{article.title}</h3>
        <p className="mt-3 text-sm leading-6 text-muted">{article.excerpt}</p>
        <Link href={`/insights/${article.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-primary">
          Read Insight
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </article>
  );
}
