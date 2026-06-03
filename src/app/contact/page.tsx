import { Mail, MapPin, Phone } from "lucide-react";
import { ContactTabs } from "@/components/forms/ContactTabs";
import { PageHero } from "@/components/ui/PageHero";
import { contactInfo } from "@/data/contact";
import { externalLinks } from "@/data/externalLinks";

export default function ContactPage() {
  return (
    <main>
      <PageHero title="Let's Talk" subtitle="Choose the enquiry type that best matches your request. Contact details remain placeholders until approved." breadcrumb="Contact" />
      <section className="py-16 md:py-24">
        <div className="section-shell grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <ContactTabs />
          <div className="space-y-5">
            <ContactCard icon={<Mail />} title="General" text={contactInfo.general} />
            <ContactCard icon={<Phone />} title="WhatsApp" text={externalLinks.whatsapp} />
            <ContactCard icon={<MapPin />} title="Location" text={contactInfo.location} />
            <div className="rounded-card bg-near-black p-7 text-white shadow-soft"><h2 className="font-[var(--font-heading)] text-2xl font-extrabold">Map Placeholder</h2><p className="mt-3 text-white/70">Map embed and business-hours placeholder pending official location details.</p></div>
          </div>
        </div>
      </section>
    </main>
  );
}

function ContactCard({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="rounded-card bg-white p-7 shadow-soft">
      <div className="mb-5 text-primary">{icon}</div>
      <h2 className="font-[var(--font-heading)] text-2xl font-extrabold">{title}</h2>
      <p className="mt-3 text-muted">{text}</p>
    </div>
  );
}
