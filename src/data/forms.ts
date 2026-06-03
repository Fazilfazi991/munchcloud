import type { FormField } from "@/types";

export const leadFormFields: FormField[] = [
  { name: "fullName", label: "Full name", required: true },
  { name: "phone", label: "Phone", type: "tel", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "currentLocation", label: "Current location", required: true },
  { name: "preferredCuisine", label: "Preferred cuisine", required: true },
  {
    name: "partnerType",
    label: "Partner type",
    type: "select",
    required: true,
    options: ["Food entrepreneur", "Existing restaurant", "Investor", "Franchise partner", "Other"]
  },
  {
    name: "budgetRange",
    label: "Budget range",
    type: "select",
    required: true,
    options: ["Placeholder: to be discussed", "Under review", "Expansion budget", "Not sure yet"]
  },
  {
    name: "preferredTimeline",
    label: "Preferred timeline",
    type: "select",
    required: true,
    options: ["As soon as practical", "1-3 months", "3-6 months", "Exploring only"]
  },
  { name: "ideaDescription", label: "Idea description", type: "textarea", required: true }
];

export const compactContactFields: FormField[] = [
  { name: "fullName", label: "Full name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "phone", label: "Phone", type: "tel" },
  { name: "message", label: "Message", type: "textarea", required: true }
];

export const enquiryTypes = [
  "Customer Support",
  "Launch a Food Brand",
  "Franchise Enquiry",
  "Vendor Registration",
  "Career Enquiry",
  "General Enquiry"
];
