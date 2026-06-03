import Image from "next/image";
import { Breadcrumb } from "./Breadcrumb";

type PageHeroProps = {
  title: string;
  subtitle: string;
  eyebrow?: string;
  image?: string;
  dark?: boolean;
  breadcrumb?: string;
};

export function PageHero({ title, subtitle, eyebrow, image, dark = false, breadcrumb }: PageHeroProps) {
  return (
    <section className={`relative overflow-hidden ${dark ? "bg-near-black text-white" : "bg-cream text-near-black"}`}>
      {image ? (
        <>
          <Image src={image} alt="" fill sizes="100vw" className="object-cover opacity-30" />
          <div className={`absolute inset-0 ${dark ? "bg-near-black/72" : "bg-cream/78"}`} />
        </>
      ) : null}
      <div className="section-shell relative py-20 text-center md:py-32">
        {breadcrumb ? <Breadcrumb items={[{ label: breadcrumb }]} /> : null}
        {eyebrow ? (
          <p className="mb-5 inline-flex rounded-full bg-gold/35 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#785a00]">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mx-auto max-w-5xl font-[var(--font-heading)] text-4xl font-extrabold leading-tight md:text-6xl">
          {title}
        </h1>
        <p className={`mx-auto mt-6 max-w-3xl text-lg leading-8 ${dark ? "text-white/76" : "text-muted"}`}>{subtitle}</p>
      </div>
    </section>
  );
}
