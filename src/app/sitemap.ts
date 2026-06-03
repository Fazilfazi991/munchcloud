import type { MetadataRoute } from "next";
import { brands } from "@/data/brands";
import { insights } from "@/data/insights";
import { futureLandingPages } from "@/data/pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const staticRoutes = [
    "",
    "/brands",
    "/order",
    "/about",
    "/contact",
    "/insights",
    "/business-solutions",
    "/launch-your-brand",
    "/cloud-kitchen-solutions",
    "/franchise",
    "/managed-partnership",
    "/investors",
    "/uae",
    "/careers",
    "/faq",
    "/privacy-policy",
    "/terms",
    "/refund-policy",
    "/delivery-policy"
  ];

  return [
    ...staticRoutes,
    ...brands.map((brand) => `/brands/${brand.slug}`),
    ...insights.map((article) => `/insights/${article.slug}`),
    ...futureLandingPages.map((page) => `/${page.slug}`)
  ].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date()
  }));
}
