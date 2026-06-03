import { CheckCircle } from "lucide-react";

export function TrustBadge({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-near-black shadow-soft">
      <CheckCircle className="h-4 w-4 text-primary" aria-hidden />
      {label}
    </div>
  );
}
