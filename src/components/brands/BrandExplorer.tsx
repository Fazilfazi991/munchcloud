"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { FoodBrandCard } from "./FoodBrandCard";
import type { Brand } from "@/types";

const filters = ["All", "Chicken", "Burgers", "Italian", "Asian", "Sandwiches", "Desserts"];

export function BrandExplorer({ brands }: { brands: Brand[] }) {
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return brands.filter((brand) => {
      const matchesFilter = active === "All" || brand.category === active;
      const haystack = `${brand.name} ${brand.category} ${brand.shortDescription}`.toLowerCase();
      return matchesFilter && haystack.includes(query.toLowerCase());
    });
  }, [active, brands, query]);

  return (
    <>
      <div className="mb-8 grid gap-4 lg:grid-cols-[1fr_auto]">
        <label className="relative block">
          <span className="sr-only">Search brands</span>
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" aria-hidden />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="min-h-12 w-full rounded-full border border-line bg-white py-3 pl-12 pr-5 outline-none focus:border-primary"
            placeholder="Search brands or cuisines"
          />
        </label>
        <div className="hide-scrollbar flex gap-3 overflow-x-auto pb-1">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActive(filter)}
              className={`shrink-0 rounded-full px-5 py-3 text-sm font-bold ${active === filter ? "bg-primary text-white" : "bg-white text-near-black"}`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((brand) => (
          <FoodBrandCard key={brand.slug} brand={brand} />
        ))}
      </div>
      {filtered.length === 0 ? <p className="rounded-card bg-white p-8 text-center font-bold text-muted">No matching brands yet.</p> : null}
    </>
  );
}
