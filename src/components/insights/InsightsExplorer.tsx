"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { insightCategories } from "@/data/insights";
import type { Article } from "@/types";

export function InsightsExplorer({ articles }: { articles: Article[] }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(
    () =>
      articles.filter((article) => {
        const categoryMatch = category === "All" || article.category === category;
        const queryMatch = `${article.title} ${article.excerpt} ${article.category}`.toLowerCase().includes(query.toLowerCase());
        return categoryMatch && queryMatch;
      }),
    [articles, category, query]
  );

  return (
    <>
      <div className="mb-8 grid gap-4 lg:grid-cols-[1fr_auto]">
        <label className="relative block">
          <span className="sr-only">Search insights</span>
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" aria-hidden />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="min-h-12 w-full rounded-full border border-line bg-white py-3 pl-12 pr-5 outline-none focus:border-primary"
            placeholder="Search articles"
          />
        </label>
        <div className="hide-scrollbar flex gap-3 overflow-x-auto pb-1">
          {insightCategories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`shrink-0 rounded-full px-5 py-3 text-sm font-bold ${category === item ? "bg-primary text-white" : "bg-white text-near-black"}`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {filtered.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </>
  );
}
