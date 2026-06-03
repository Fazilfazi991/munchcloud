import { images } from "./assets";
import type { BusinessSolution } from "@/types";

export const businessSolutions: BusinessSolution[] = [
  {
    slug: "launch-your-brand",
    title: "Launch a Virtual Food Brand",
    eyebrow: "Business Solutions",
    description:
      "Turn your culinary concept into a delivery-first brand with kitchen access, brand support, licensing guidance, and delivery onboarding.",
    image: images.launch,
    bestFor: "Entrepreneurs"
  },
  {
    slug: "cloud-kitchen-solutions",
    title: "Cloud Kitchen Solutions",
    eyebrow: "Kitchen Infrastructure",
    description:
      "Access premium, operations-ready kitchen spaces designed for high-volume delivery workflows.",
    image: images.kitchen,
    bestFor: "Scale-ups"
  },
  {
    slug: "managed-partnership",
    title: "Managed Partnership",
    eyebrow: "Partnership Model",
    description:
      "Partner with Munch Cloud on concepts managed by an experienced operations team from setup to scale.",
    image: images.kitchen,
    bestFor: "Investors"
  },
  {
    slug: "investors",
    title: "Investor Enquiries",
    eyebrow: "Growth",
    description:
      "Register interest in Munch Cloud's next stage of culinary infrastructure and regional growth.",
    image: images.heroCollage,
    bestFor: "Strategic partners"
  }
];

export const franchiseFormats = [
  {
    title: "Fine Dining",
    description: "Premium full-service experiences designed for prime locations and elevated guest journeys.",
    image: images.kitchen
  },
  {
    title: "Express Brands",
    description: "High-throughput concepts for quick service, takeaway, and delivery-integrated urban centers.",
    image: images.sandwich
  },
  {
    title: "Multi-Brand Kitchens",
    description: "Cloud kitchen models operating multiple concepts from a single facility.",
    image: images.launch
  }
];
