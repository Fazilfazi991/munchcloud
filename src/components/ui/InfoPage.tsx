import { PageHero } from "./PageHero";

export function InfoPage({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <main>
      <PageHero title={title} subtitle={subtitle} breadcrumb={title} />
      <section className="py-16 md:py-24">
        <div className="section-shell">
          <div className="mx-auto max-w-4xl rounded-card bg-white p-8 shadow-soft">
            <h2 className="font-[var(--font-heading)] text-3xl font-extrabold">{title}</h2>
            <p className="mt-5 text-lg leading-8 text-muted">
              Placeholder content prepared for official review. Replace this text from the relevant content file or page once approved information is available.
            </p>
            <div className="mt-8 space-y-5">
              {["Scope placeholder", "Customer responsibilities placeholder", "Company responsibilities placeholder", "Review note"].map((item) => (
                <section key={item} className="rounded-card-sm bg-cream p-5">
                  <h3 className="font-[var(--font-heading)] text-xl font-extrabold">{item}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">Legal-review placeholder. Do not treat this copy as an active legal policy.</p>
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
