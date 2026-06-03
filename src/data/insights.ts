import { images } from "./assets";
import type { Article } from "@/types";

export const insights: Article[] = [
  {
    slug: "delivery-first-brands",
    title: "What Makes a Delivery-First Food Brand Work",
    excerpt: "A practical look at menu focus, packaging, and operations for cloud-kitchen concepts.",
    category: "Food Business",
    dateLabel: "Placeholder date",
    image: images.chicken
  },
  {
    slug: "multi-brand-kitchens",
    title: "Inside the Multi-Brand Kitchen Model",
    excerpt: "How shared infrastructure can support multiple culinary identities from one kitchen.",
    category: "Cloud Kitchens",
    dateLabel: "Placeholder date",
    image: images.kitchen
  },
  {
    slug: "qatar-to-uae-expansion",
    title: "From Qatar to the UAE",
    excerpt: "Why regional expansion needs local taste, operational discipline, and flexible formats.",
    category: "UAE Expansion",
    dateLabel: "Placeholder date",
    image: images.launch
  }
];

export const insightCategories = ["All", "Cloud Kitchens", "Food Business", "Franchise", "Qatar", "UAE Expansion", "Company News"];

export function getInsight(slug: string) {
  return insights.find((article) => article.slug === slug);
}
