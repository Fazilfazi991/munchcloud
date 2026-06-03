import Image from "next/image";
import Link from "next/link";
import { ChefHat } from "lucide-react";
import type { Brand } from "@/types";

export function FoodBrandCard({ brand, compact = false }: { brand: Brand; compact?: boolean }) {
  return (
    <article className="group flex min-w-[290px] flex-col overflow-hidden rounded-card bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-lift">
      <div className={`relative ${compact ? "h-48" : "h-56"} overflow-hidden bg-line`}>
        <Image
          src={brand.heroImage}
          alt={`${brand.name} food photography`}
          fill
          sizes="(max-width: 768px) 290px, 410px"
          className={`object-cover transition duration-500 group-hover:scale-105 ${brand.comingSoon ? "grayscale" : ""}`}
        />
        <span className="absolute right-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-bold text-muted shadow-soft">
          {brand.category}
        </span>
        {brand.comingSoon ? (
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white px-5 py-2 text-sm font-extrabold uppercase tracking-wide text-primary">
            Coming Soon
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-start justify-between gap-4">
          <div>
            {brand.logoImage ? (
              <div className="relative mb-4 h-16 w-40">
                <Image src={brand.logoImage} alt={`${brand.name} logo`} fill sizes="160px" className="object-contain object-left" />
              </div>
            ) : (
              <p className="mb-3 text-sm font-bold text-muted">{brand.logo}</p>
            )}
            <h3 className="font-[var(--font-heading)] text-2xl font-extrabold leading-tight">{brand.name}</h3>
          </div>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <ChefHat className="h-5 w-5" aria-hidden />
          </span>
        </div>
        <p className="mb-6 flex-1 text-sm leading-6 text-muted">{brand.shortDescription}</p>
        <div className="grid grid-cols-2 gap-3">
          <Link href={`/brands/${brand.slug}`} className="rounded-full border border-primary px-4 py-3 text-center text-sm font-extrabold text-primary transition hover:bg-primary hover:text-white">
            View Brand
          </Link>
          <Link href="/order" className={`rounded-full px-4 py-3 text-center text-sm font-extrabold transition ${brand.comingSoon ? "bg-line text-muted" : "bg-primary text-white hover:bg-primary-deep"}`}>
            Order Now
          </Link>
        </div>
      </div>
    </article>
  );
}
