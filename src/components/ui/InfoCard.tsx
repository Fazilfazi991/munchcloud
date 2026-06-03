import { LucideIcon } from "lucide-react";

export function InfoCard({ title, description, icon: Icon }: { title: string; description: string; icon: LucideIcon }) {
  return (
    <article className="rounded-card bg-white p-6 shadow-soft">
      <Icon className="mb-5 h-7 w-7 text-primary" aria-hidden />
      <h3 className="font-[var(--font-heading)] text-xl font-extrabold">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-muted">{description}</p>
    </article>
  );
}
