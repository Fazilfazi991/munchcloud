import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BusinessSolution } from "@/types";

export function PartnershipCard({ solution, large = false }: { solution: BusinessSolution; large?: boolean }) {
  return (
    <article className={`overflow-hidden rounded-card bg-white p-4 shadow-soft ${large ? "md:col-span-2" : ""}`}>
      <div className={`relative overflow-hidden rounded-[18px] ${large ? "h-72" : "h-48"}`}>
        <Image src={solution.image} alt={solution.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
        <span className="absolute right-3 top-3 rounded-full bg-gold px-3 py-1 text-xs font-bold text-near-black">
          Best suited for: {solution.bestFor}
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-[var(--font-heading)] text-2xl font-extrabold">{solution.title}</h3>
        <p className="mt-3 text-sm leading-6 text-muted">{solution.description}</p>
        <Link href={`/${solution.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-primary">
          Learn More
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </article>
  );
}
