import { images } from "./assets";
import type { Brand } from "@/types";

export const brands: Brand[] = [
  {
    slug: "mr-clucks-chicken-fries",
    name: "Mr. Cluck's Chicken & Fries",
    category: "Chicken",
    shortDescription: "Crispy, golden chicken sandwiches and fries with crave-able delivery-first energy.",
    description:
      "A premium chicken concept focused on crispy sandwiches, loaded fries, and bold sauces prepared for reliable delivery across Doha.",
    logo: "Placeholder logo: Mr. Cluck's",
    logoImage: "/brand-logos/mr-clucks.png",
    heroImage: images.chicken,
    accentColor: "#F51B17",
    secondaryColor: "#F6C449",
    orderLinks: {
      munchCloudExpress: "Placeholder: Munch Cloud Express ordering link",
      talabat: "Placeholder: Talabat link",
      snoonu: "Placeholder: Snoonu link",
      deliveroo: "Placeholder: Deliveroo link",
      rafeeq: "Placeholder: Rafeeq link"
    },
    signatureItems: [
      {
        name: "Signature Crispy Chicken Sandwich",
        description: "Placeholder menu item built around crispy chicken, soft bread, and house-style sauce direction.",
        placeholderValue: "Editable placeholder value"
      },
      {
        name: "Loaded Chicken Fries",
        description: "Placeholder loaded fries concept for delivery-friendly comfort food.",
        placeholderValue: "Editable placeholder value"
      },
      {
        name: "Cluck's Sauce Box",
        description: "Placeholder shareable format for future menu testing.",
        placeholderValue: "Editable placeholder value"
      }
    ],
    offers: [
      {
        title: "Opening offer placeholder",
        description: "Editable offer slot. Add official timing, terms, and channels after approval."
      },
      {
        title: "Combo placeholder",
        description: "Editable combo slot without price claims."
      }
    ],
    benefits: ["Crispy delivery-friendly format", "Bold sauce-led menu", "Late-night friendly comfort food"]
  },
  {
    slug: "farfalle-simply-italian",
    name: "Farfalle Simply Italian",
    category: "Italian",
    shortDescription: "Simple Italian comfort food built around pasta, sauces, and warm delivery rituals.",
    description:
      "Farfalle brings Italian comfort food into the cloud-kitchen model with pasta-led menus and classic flavour profiles.",
    logo: "Placeholder logo: Farfalle",
    logoImage: "/brand-logos/farfalle.png",
    heroImage: images.pasta,
    accentColor: "#C91512",
    secondaryColor: "#FFF8ED",
    orderLinks: {
      munchCloudExpress: "Placeholder: Munch Cloud Express ordering link"
    },
    signatureItems: [
      { name: "Tomato Farfalle", description: "Editable pasta placeholder.", placeholderValue: "Editable placeholder value" },
      { name: "Creamy Pasta Bowl", description: "Editable pasta placeholder.", placeholderValue: "Editable placeholder value" },
      { name: "Italian Side Set", description: "Editable side placeholder.", placeholderValue: "Editable placeholder value" }
    ],
    offers: [{ title: "Pasta offer placeholder", description: "Editable offer slot pending approval." }],
    benefits: ["Comfort-led Italian menu", "Simple repeat ordering", "Delivery-focused pasta packaging"]
  },
  {
    slug: "subculture-burger-bites",
    name: "Subculture Burger & Bites",
    category: "Burgers",
    shortDescription: "Smash burgers, loaded bites, and a bold fast-casual attitude.",
    description:
      "A burger and bites brand shaped for high-throughput delivery without losing indulgent, premium fast-casual character.",
    logo: "Placeholder logo: Subculture",
    logoImage: "/brand-logos/subculture.png",
    heroImage: images.burger,
    accentColor: "#151515",
    secondaryColor: "#F51B17",
    orderLinks: {
      munchCloudExpress: "Placeholder: Munch Cloud Express ordering link"
    },
    signatureItems: [
      { name: "Signature Smash Burger", description: "Editable burger placeholder.", placeholderValue: "Editable placeholder value" },
      { name: "Loaded Bites", description: "Editable bites placeholder.", placeholderValue: "Editable placeholder value" },
      { name: "Sauce Flight", description: "Editable sauce placeholder.", placeholderValue: "Editable placeholder value" }
    ],
    offers: [{ title: "Burger bundle placeholder", description: "Editable offer slot pending approval." }],
    benefits: ["Bold fast-casual identity", "Burger and bites menu", "Delivery-first packaging direction"]
  },
  {
    slug: "hanoi-pan-asian-cuisine",
    name: "Hanoi Pan Asian Cuisine",
    category: "Asian",
    shortDescription: "Aromatic noodles, rice bowls, and Pan Asian favourites prepared for fresh delivery.",
    description:
      "Hanoi focuses on vibrant Pan Asian comfort food, balancing street-food energy with cloud-kitchen consistency.",
    logo: "Placeholder logo: Hanoi",
    logoImage: "/brand-logos/hanoi.png",
    heroImage: images.noodles,
    accentColor: "#F51B17",
    secondaryColor: "#F6C449",
    orderLinks: {
      munchCloudExpress: "Placeholder: Munch Cloud Express ordering link"
    },
    signatureItems: [
      { name: "Aromatic Noodle Bowl", description: "Editable Asian bowl placeholder.", placeholderValue: "Editable placeholder value" },
      { name: "Rice Bowl Placeholder", description: "Editable rice bowl placeholder.", placeholderValue: "Editable placeholder value" },
      { name: "Street-Style Side", description: "Editable side placeholder.", placeholderValue: "Editable placeholder value" }
    ],
    offers: [{ title: "Bowl offer placeholder", description: "Editable offer slot pending approval." }],
    benefits: ["Vibrant Pan Asian profile", "Bowl-led delivery menu", "Comfort food variety"]
  },
  {
    slug: "granary-deli-sandwich-bar",
    name: "Granary Deli & Sandwich Bar",
    category: "Sandwiches",
    shortDescription: "Fresh deli sandwiches, stacked fillings, and casual all-day comfort.",
    description:
      "Granary is an artisanal deli-style concept designed around sandwiches, fresh bread, and easy repeat ordering.",
    logo: "Placeholder logo: Granary",
    logoImage: "/brand-logos/granary.png",
    heroImage: images.sandwich,
    accentColor: "#292929",
    secondaryColor: "#F6C449",
    orderLinks: {
      munchCloudExpress: "Placeholder: Munch Cloud Express ordering link"
    },
    signatureItems: [
      { name: "Granary Deli Sandwich", description: "Editable deli placeholder.", placeholderValue: "Editable placeholder value" },
      { name: "Stacked Sandwich Box", description: "Editable sandwich placeholder.", placeholderValue: "Editable placeholder value" },
      { name: "Side Salad Placeholder", description: "Editable side placeholder.", placeholderValue: "Editable placeholder value" }
    ],
    offers: [{ title: "Lunch set placeholder", description: "Editable offer slot pending approval." }],
    benefits: ["All-day sandwich comfort", "Fresh bread direction", "Pickup and delivery friendly"]
  },
  {
    slug: "mister-caker",
    name: "Mister Caker",
    category: "Desserts",
    shortDescription: "Decadent cakes and sweet treats prepared for the next dessert drop.",
    description:
      "Mister Caker is a coming-soon dessert concept. Final menu and ordering details are pending official confirmation.",
    logo: "Placeholder logo: Mister Caker",
    heroImage: images.heroCollage,
    accentColor: "#F6C449",
    secondaryColor: "#FFF8ED",
    comingSoon: true,
    orderLinks: {
      munchCloudExpress: "Placeholder: coming soon"
    },
    signatureItems: [
      { name: "Cake Slice Placeholder", description: "Editable dessert placeholder.", placeholderValue: "Editable placeholder value" },
      { name: "Dessert Box Placeholder", description: "Editable dessert placeholder.", placeholderValue: "Editable placeholder value" },
      { name: "Sweet Treat Placeholder", description: "Editable dessert placeholder.", placeholderValue: "Editable placeholder value" }
    ],
    offers: [{ title: "Coming soon offer placeholder", description: "Editable offer slot pending launch." }],
    benefits: ["Coming soon dessert concept", "Sweet treat menu direction", "Future dessert drop planning"]
  }
];

export function getBrand(slug: string) {
  return brands.find((brand) => brand.slug === slug);
}
