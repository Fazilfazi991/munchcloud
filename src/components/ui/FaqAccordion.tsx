"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export function FaqAccordion({ items }: { items: Array<{ question: string; answer: string }> }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <div key={item.question} className="rounded-card-sm bg-white shadow-soft">
          <button
            type="button"
            onClick={() => setOpen(open === index ? -1 : index)}
            className="flex w-full items-center justify-between gap-4 p-5 text-left font-[var(--font-heading)] text-lg font-extrabold"
            aria-expanded={open === index}
          >
            {item.question}
            <ChevronDown className={`h-5 w-5 shrink-0 text-primary transition ${open === index ? "rotate-180" : ""}`} aria-hidden />
          </button>
          {open === index ? <p className="px-5 pb-5 text-sm leading-6 text-muted">{item.answer}</p> : null}
        </div>
      ))}
    </div>
  );
}
