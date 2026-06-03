import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type CtaButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "dark" | "gold";
  className?: string;
};

export function CtaButton({ href, children, variant = "primary", className }: CtaButtonProps) {
  const variants = {
    primary: "bg-primary text-white shadow-[0_16px_35px_rgba(245,27,23,0.22)] hover:bg-primary-deep",
    outline: "border-2 border-primary text-primary hover:bg-primary hover:text-white",
    dark: "bg-near-black text-white hover:bg-charcoal",
    gold: "bg-gold text-near-black hover:bg-[#ffd767]"
  };

  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold tracking-wide transition",
        variants[variant],
        className
      )}
    >
      <span>{children}</span>
      <ArrowRight aria-hidden className="h-4 w-4" />
    </Link>
  );
}
