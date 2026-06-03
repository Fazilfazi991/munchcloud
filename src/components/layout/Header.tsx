"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Globe2, Menu, X } from "lucide-react";
import { businessDropdown, navigation } from "@/data/navigation";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-cream/86 backdrop-blur-xl">
      <div className="section-shell flex h-[72px] items-center justify-between">
        <Link href="/" className="font-[var(--font-heading)] text-2xl font-extrabold text-primary">
          Munch Cloud
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Desktop navigation">
          {navigation.map((item) =>
            item.label === "Business Solutions" ? (
              <div className="group relative" key={item.href}>
                <Link href={item.href} className="flex items-center gap-1 text-sm font-bold hover:text-primary">
                  {item.label}
                  <ChevronDown className="h-4 w-4" aria-hidden />
                </Link>
                <div className="invisible absolute left-0 top-8 w-72 rounded-card-sm border border-line bg-white p-3 opacity-0 shadow-soft transition group-hover:visible group-hover:opacity-100">
                  {businessDropdown.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block rounded-2xl px-4 py-3 text-sm font-bold text-muted hover:bg-cream hover:text-primary"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link key={item.href} href={item.href} className="text-sm font-bold hover:text-primary">
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button className="inline-flex items-center gap-1 text-sm font-extrabold" type="button" aria-label="Language switch placeholder">
            <Globe2 className="h-4 w-4" aria-hidden />
            EN / AR
          </button>
          <Link
            href="/launch-your-brand"
            className="rounded-full border-2 border-primary px-5 py-3 text-sm font-extrabold text-primary transition hover:bg-primary hover:text-white"
          >
            Launch Your Brand
          </Link>
          <Link
            href="/order"
            className="rounded-full bg-primary px-6 py-3 text-sm font-extrabold text-white transition hover:bg-primary-deep"
          >
            Order Now
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white lg:hidden"
          aria-label="Open navigation"
          onClick={() => setOpen(true)}
        >
          <Menu className="h-5 w-5" aria-hidden />
        </button>
      </div>

      <div
        className={`fixed inset-0 z-50 bg-near-black/40 transition lg:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpen(false)}
      />
      <aside
        className={`fixed bottom-0 right-0 top-0 z-50 w-[86vw] max-w-sm bg-cream p-6 shadow-2xl transition-transform lg:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Mobile navigation drawer"
      >
        <div className="mb-8 flex items-center justify-between">
          <span className="font-[var(--font-heading)] text-xl font-extrabold text-primary">Munch Cloud</span>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white"
            aria-label="Close navigation"
            onClick={() => setOpen(false)}
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>
        <nav className="flex flex-col gap-2">
          {navigation.map((item) => (
            <Link
              href={item.href}
              key={item.href}
              onClick={() => setOpen(false)}
              className="rounded-2xl bg-white px-4 py-4 text-base font-extrabold text-near-black"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <Link href="/order" onClick={() => setOpen(false)} className="rounded-full bg-primary px-4 py-3 text-center text-sm font-extrabold text-white">
            Order Food
          </Link>
          <Link href="/launch-your-brand" onClick={() => setOpen(false)} className="rounded-full border-2 border-primary px-4 py-3 text-center text-sm font-extrabold text-primary">
            Start a Brand
          </Link>
        </div>
      </aside>
    </header>
  );
}
