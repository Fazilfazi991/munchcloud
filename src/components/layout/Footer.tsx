import Link from "next/link";
import { Facebook, Instagram, Linkedin, Send } from "lucide-react";
import { businessDropdown, navigation } from "@/data/navigation";

export function Footer() {
  return (
    <footer className="mt-20 bg-near-black pb-24 text-white md:pb-0">
      <div className="section-shell grid gap-10 rounded-t-[36px] py-14 md:grid-cols-[1.4fr_1fr_1fr_1.1fr] md:py-20">
        <div>
          <Link href="/" className="font-[var(--font-heading)] text-4xl font-extrabold text-primary">
            Munch Cloud
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-6 text-white/64">
            Elevating the culinary landscape through smart kitchens, original brands, and delivery-first solutions.
          </p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Facebook, Linkedin].map((Icon, index) => (
              <span key={index} className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-primary">
                <Icon className="h-4 w-4" aria-hidden />
              </span>
            ))}
          </div>
        </div>
        <FooterColumn
          title="Navigate"
          links={navigation.slice(0, 5).map((item) => ({ label: item.label, href: item.href }))}
        />
        <FooterColumn title="Business" links={businessDropdown.map((item) => ({ label: item.label, href: item.href }))} />
        <div>
          <h3 className="font-[var(--font-heading)] text-xl font-extrabold">Join the Club</h3>
          <p className="mt-4 text-sm leading-6 text-white/64">Get placeholder updates on new brands, offers, and partnership news.</p>
          <form className="mt-5 flex overflow-hidden rounded-full border border-white/15 bg-white/8">
            <input
              className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-white placeholder:text-white/42 outline-none"
              type="email"
              placeholder="Your email address"
              aria-label="Email address"
            />
            <button className="bg-primary px-4" type="button" aria-label="Newsletter placeholder submit">
              <Send className="h-4 w-4" aria-hidden />
            </button>
          </form>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="section-shell flex flex-col gap-3 py-5 text-xs text-white/45 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Munch Cloud Culinary Concepts. Born in Qatar. Built for the World.</p>
          <div className="flex gap-4">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms">Terms</Link>
            <span>EN / AR</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: Array<{ label: string; href: string }> }) {
  return (
    <div>
      <h3 className="font-[var(--font-heading)] text-xl font-extrabold">{title}</h3>
      <div className="mt-4 flex flex-col gap-3">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="text-sm font-bold text-white/60 transition hover:text-gold">
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
