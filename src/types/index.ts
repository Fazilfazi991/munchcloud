export type OrderLinks = {
  munchCloudExpress?: string;
  talabat?: string;
  snoonu?: string;
  deliveroo?: string;
  rafeeq?: string;
};

export type Brand = {
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  description: string;
  logo: string;
  logoImage?: string;
  heroImage: string;
  accentColor: string;
  secondaryColor: string;
  comingSoon?: boolean;
  orderLinks?: OrderLinks;
  signatureItems?: Array<{
    name: string;
    description: string;
    placeholderValue: string;
  }>;
  offers?: Array<{
    title: string;
    description: string;
  }>;
  benefits?: string[];
};

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  dateLabel: string;
  image: string;
};

export type BusinessSolution = {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  image: string;
  bestFor: string;
};

export type FormField = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select";
  required?: boolean;
  options?: string[];
  placeholder?: string;
};
